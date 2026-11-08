import type { ContentManifest } from '../schema/content';
import { getMeta, setMeta } from '../data/repositories';
import { computeSha256, compareSemver } from './crypto';
import { validateManifest } from './manifest';
import { createDefaultContentStorage } from './cache-storage';
import type {
  SyncStatus,
  SyncProgress,
  ContentFetcher,
  IContentStorage,
} from './types';

export interface ContentSyncOptions {
  appVersion?: string;
  storage?: IContentStorage;
  fetcher?: ContentFetcher;
}

export class ContentSyncError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ContentSyncError';
  }
}

export class ContentSync {
  public status: SyncStatus = 'idle';
  public progress: SyncProgress = {
    filesCompleted: 0,
    filesTotal: 0,
    bytesCompleted: 0,
    bytesTotal: 0,
  };
  public activeManifest: ContentManifest | null = null;
  public pendingManifest: ContentManifest | null = null;

  private appVersion: string;
  private storage: IContentStorage;
  private fetcher: ContentFetcher | null;
  private listeners: Set<(status: SyncStatus, progress: SyncProgress) => void> = new Set();

  constructor(options?: ContentSyncOptions) {
    this.appVersion = options?.appVersion ?? '0.1.0';
    this.storage = options?.storage ?? createDefaultContentStorage();
    this.fetcher = options?.fetcher ?? null;
  }

  /**
   * Mendaftarkan pendengar perubahan status dan progres.
   */
  public subscribe(listener: (status: SyncStatus, progress: SyncProgress) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener(this.status, { ...this.progress });
    }
  }

  private setStatus(status: SyncStatus): void {
    this.status = status;
    this.notify();
  }

  /**
   * Menginisialisasi manifes aktif dari IndexedDB meta jika ada.
   */
  public async initFromStorage(): Promise<void> {
    try {
      const saved = await getMeta<ContentManifest | null>('active_manifest', null);
      if (saved) {
        this.activeManifest = validateManifest(saved);
        this.setStatus('ready');
      }
    } catch {
      // Jika belum ada di meta, status tetap idle
    }
  }

  /**
   * Memeriksa dan mengunduh konten dari manifes (ARCH §10, UT-CL-01..04).
   */
  public async checkAndUpdate(
    manifestInput?: ContentManifest | string,
    customFetcher?: ContentFetcher
  ): Promise<void> {
    const fetcher = customFetcher ?? this.fetcher;
    this.setStatus('checking');

    let manifest: ContentManifest;

    try {
      if (typeof manifestInput === 'object' && manifestInput !== null) {
        manifest = validateManifest(manifestInput);
      } else {
        if (!fetcher) {
          throw new ContentSyncError('Fetcher tidak tersedia untuk mengambil manifest');
        }
        manifest = await fetcher.fetchManifest(
          typeof manifestInput === 'string' ? manifestInput : undefined
        );
        manifest = validateManifest(manifest);
      }

      // 1. Gerbang Kompatibilitas (UT-CL-04, ARCH §10.6)
      if (compareSemver(manifest.min_app_version, this.appVersion) > 0) {
        this.setStatus('incompatible');
        return;
      }

      // 2. Jika versi sama dengan yang sedang aktif dan sudah siap
      if (
        this.activeManifest &&
        this.activeManifest.content_version === manifest.content_version
      ) {
        this.setStatus('ready');
        return;
      }

      // 3. Mulai unduh berkas
      const isUpdate = this.activeManifest !== null;
      this.setStatus(isUpdate ? 'update_downloading' : 'downloading');

      const files = manifest.files;
      const totalBytes = files.reduce((acc, f) => acc + f.bytes, 0);

      this.progress = {
        filesCompleted: 0,
        filesTotal: files.length,
        bytesCompleted: 0,
        bytesTotal: totalBytes,
      };
      this.notify();

      // Unduh dan verifikasi tiap berkas ke penampung sementara (UT-CL-02, UT-CL-03)
      const downloadedFiles = new Map<string, ArrayBuffer>();

      for (const file of files) {
        if (!fetcher) {
          throw new ContentSyncError(`Fetcher tidak tersedia untuk mengambil berkas ${file.path}`);
        }

        const buffer = await fetcher.fetchFile(file.path);

        // Verifikasi ukuran bytes
        if (buffer.byteLength !== file.bytes) {
          throw new ContentSyncError(
            `Ukuran berkas ${file.path} tidak cocok: ekspektasi ${file.bytes}, dapat ${buffer.byteLength}`
          );
        }

        // Verifikasi SHA-256 (UT-CL-02)
        const computedSha = await computeSha256(buffer);
        if (computedSha.toLowerCase() !== file.sha256.toLowerCase()) {
          throw new ContentSyncError(
            `Hash SHA-256 berkas ${file.path} tidak cocok: ekspektasi ${file.sha256}, dapat ${computedSha}`
          );
        }

        downloadedFiles.set(file.path, buffer);

        this.progress.filesCompleted += 1;
        this.progress.bytesCompleted += buffer.byteLength;
        this.notify();
      }

      // Semua berkas terverifikasi, tulis ke storage
      for (const [filePath, buffer] of downloadedFiles.entries()) {
        await this.storage.put(filePath, buffer);
      }

      // 4. Aktivasi versi
      if (!isUpdate) {
        // Pemasangan pertama: langsung aktif
        this.activeManifest = manifest;
        await setMeta('active_manifest', manifest);
        await setMeta('content_version', manifest.content_version);
        this.setStatus('ready');
      } else {
        // Pembaruan: simpan sebagai pending (UT-CL-03)
        this.pendingManifest = manifest;
        this.setStatus('update_available');
      }
    } catch (err) {
      // Kegagalan unduh/verifikasi: versi lama tetap aktif (UT-CL-03)
      this.setStatus('error');
      throw err;
    }
  }

  /**
   * Menerapkan pembaruan yang siap di latar belakang secara atomik (ARCH §10.4).
   */
  public async applyUpdate(): Promise<void> {
    if (!this.pendingManifest) {
      return;
    }

    const previousManifest = this.activeManifest;
    const newManifest = this.pendingManifest;

    // Simpan ke meta
    await setMeta('active_manifest', newManifest);
    await setMeta('content_version', newManifest.content_version);

    this.activeManifest = newManifest;
    this.pendingManifest = null;

    // Bersihkan berkas lama yang tidak lagi dirujuk
    if (previousManifest) {
      const newPaths = new Set(newManifest.files.map((f) => f.path));
      for (const oldFile of previousManifest.files) {
        if (!newPaths.has(oldFile.path)) {
          await this.storage.delete(oldFile.path);
        }
      }
    }

    this.setStatus('ready');
  }

  /**
   * Membaca berkas konten dari storage terverifikasi.
   */
  public async loadFile(path: string): Promise<ArrayBuffer> {
    const data = await this.storage.get(path);
    if (!data) {
      throw new ContentSyncError(`Berkas konten tidak ditemukan di cache: ${path}`);
    }
    return data;
  }
}
