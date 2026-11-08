import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  ContentSync,
  ContentSyncError,
  MemoryContentStorage,
  computeSha256,
  type ContentFetcher,
} from '../../../src/content-loader';
import type { ContentManifest } from '../../../src/schema/content';
import { getDB, closeDB, getMeta } from '../../../src/data';

describe('Content Loader & ContentSync (UT-CL-01..04)', () => {
  let storage: MemoryContentStorage;

  beforeEach(async () => {
    storage = new MemoryContentStorage();
    await closeDB();
    const db = await getDB();
    const storeNames = Array.from(db.objectStoreNames);
    const tx = db.transaction(storeNames, 'readwrite');
    for (const name of storeNames) {
      await tx.objectStore(name).clear();
    }
    await tx.done;
  });

  afterEach(async () => {
    await closeDB();
  });

  it('UT-CL-01: Mengunduh semua berkas, verifikasi sha256, dan status siap', async () => {
    const file1Content = new TextEncoder().encode(JSON.stringify([{ module_id: 'm1' }])).buffer;
    const file1Sha = await computeSha256(file1Content);

    const manifest: ContentManifest = {
      content_version: '2026.11.08+v1',
      content_schema_version: 1,
      min_app_version: '0.1.0',
      built_at: new Date().toISOString(),
      files: [
        {
          path: 'c/abc12345.modules.json',
          bytes: file1Content.byteLength,
          sha256: file1Sha,
          kind: 'modules',
        },
      ],
      counts: {
        modules: 1,
        topics: 0,
        questions: {
          skd_twk: 0,
          skd_tiu_verbal: 0,
          skd_tiu_numerik: 0,
          skd_tiu_figural: 0,
          skd_tkp: 0,
          skb_it: 0,
          panduan: 0,
        },
        flashcards: 0,
        labs: 0,
      },
      retired_ids: [],
    };

    const fetcher: ContentFetcher = {
      fetchManifest: async () => manifest,
      fetchFile: async (filePath: string) => {
        if (filePath === 'c/abc12345.modules.json') {
          return file1Content;
        }
        throw new Error('File not found');
      },
    };

    const sync = new ContentSync({
      appVersion: '0.1.0',
      storage,
      fetcher,
    });

    expect(sync.status).toBe('idle');
    await sync.checkAndUpdate(manifest);

    expect(sync.status).toBe('ready');
    expect(sync.activeManifest?.content_version).toBe('2026.11.08+v1');
    expect(await storage.has('c/abc12345.modules.json')).toBe(true);

    // Meta di DB juga mencatat manifest aktif
    const metaManifest = await getMeta<ContentManifest | null>('active_manifest', null);
    expect(metaManifest?.content_version).toBe('2026.11.08+v1');
  });

  it('UT-CL-02: Berkas dengan sha256 salah ditolak dan proses dibatalkan', async () => {
    const file1Content = new TextEncoder().encode('konten asli').buffer;
    const corruptedContent = new TextEncoder().encode('konten palsu').buffer;
    const file1Sha = await computeSha256(file1Content);

    const manifest: ContentManifest = {
      content_version: '2026.11.08+v2',
      content_schema_version: 1,
      min_app_version: '0.1.0',
      built_at: new Date().toISOString(),
      files: [
        {
          path: 'c/corrupt.json',
          bytes: corruptedContent.byteLength,
          sha256: file1Sha, // Hash tidak akan cocok dengan corruptedContent!
          kind: 'modules',
        },
      ],
      counts: {
        modules: 1,
        topics: 0,
        questions: {
          skd_twk: 0,
          skd_tiu_verbal: 0,
          skd_tiu_numerik: 0,
          skd_tiu_figural: 0,
          skd_tkp: 0,
          skb_it: 0,
          panduan: 0,
        },
        flashcards: 0,
        labs: 0,
      },
      retired_ids: [],
    };

    const fetcher: ContentFetcher = {
      fetchManifest: async () => manifest,
      fetchFile: async () => corruptedContent,
    };

    const sync = new ContentSync({
      appVersion: '0.1.0',
      storage,
      fetcher,
    });

    await expect(sync.checkAndUpdate(manifest)).rejects.toThrow(ContentSyncError);
    expect(sync.status).toBe('error');
    expect(await storage.has('c/corrupt.json')).toBe(false);
  });

  it('UT-CL-03: Pembaruan atomik: kegagalan di tengah jalan menjaga versi lama tetap aktif', async () => {
    // 1. Sukses pasang v1
    const file1 = new TextEncoder().encode('file 1 v1').buffer;
    const sha1 = await computeSha256(file1);

    const manifestV1: ContentManifest = {
      content_version: 'v1.0.0',
      content_schema_version: 1,
      min_app_version: '0.1.0',
      built_at: new Date().toISOString(),
      files: [{ path: 'c/v1.json', bytes: file1.byteLength, sha256: sha1, kind: 'modules' }],
      counts: {
        modules: 1,
        topics: 0,
        questions: {
          skd_twk: 0,
          skd_tiu_verbal: 0,
          skd_tiu_numerik: 0,
          skd_tiu_figural: 0,
          skd_tkp: 0,
          skb_it: 0,
          panduan: 0,
        },
        flashcards: 0,
        labs: 0,
      },
      retired_ids: [],
    };

    const fetcherV1: ContentFetcher = {
      fetchManifest: async () => manifestV1,
      fetchFile: async () => file1,
    };

    const sync = new ContentSync({
      appVersion: '0.1.0',
      storage,
      fetcher: fetcherV1,
    });

    await sync.checkAndUpdate(manifestV1);
    expect(sync.status).toBe('ready');
    expect(sync.activeManifest?.content_version).toBe('v1.0.0');

    // 2. Sekarang ada manifest v2 dengan 2 berkas, di mana berkas kedua gagal unduh
    const file2A = new TextEncoder().encode('file 2A').buffer;
    const sha2A = await computeSha256(file2A);

    const manifestV2: ContentManifest = {
      content_version: 'v2.0.0',
      content_schema_version: 1,
      min_app_version: '0.1.0',
      built_at: new Date().toISOString(),
      files: [
        { path: 'c/v2a.json', bytes: file2A.byteLength, sha256: sha2A, kind: 'modules' },
        { path: 'c/v2b.json', bytes: 100, sha256: '0'.repeat(64), kind: 'topics' },
      ],
      counts: {
        modules: 1,
        topics: 0,
        questions: {
          skd_twk: 0,
          skd_tiu_verbal: 0,
          skd_tiu_numerik: 0,
          skd_tiu_figural: 0,
          skd_tkp: 0,
          skb_it: 0,
          panduan: 0,
        },
        flashcards: 0,
        labs: 0,
      },
      retired_ids: [],
    };

    const fetcherV2: ContentFetcher = {
      fetchManifest: async () => manifestV2,
      fetchFile: async (p) => {
        if (p === 'c/v2a.json') return file2A;
        throw new Error('Network timeout downloading v2b');
      },
    };

    // Percobaan update harus gagal
    await expect(sync.checkAndUpdate(manifestV2, fetcherV2)).rejects.toThrow();

    // Versi aktif tetap v1.0.0! (atomik)
    expect(sync.activeManifest?.content_version).toBe('v1.0.0');
    expect(sync.pendingManifest).toBeNull();
  });

  it('UT-CL-04: Gerbang kompatibilitas: min_app_version lebih tinggi menghasilkan incompatible', async () => {
    const manifestFutureApp: ContentManifest = {
      content_version: 'v3.0.0',
      content_schema_version: 2,
      min_app_version: '2.0.0', // Membutuhkan app 2.0.0 padahal app saat ini 0.1.0
      built_at: new Date().toISOString(),
      files: [],
      counts: {
        modules: 0,
        topics: 0,
        questions: {
          skd_twk: 0,
          skd_tiu_verbal: 0,
          skd_tiu_numerik: 0,
          skd_tiu_figural: 0,
          skd_tkp: 0,
          skb_it: 0,
          panduan: 0,
        },
        flashcards: 0,
        labs: 0,
      },
      retired_ids: [],
    };

    const sync = new ContentSync({
      appVersion: '0.1.0',
      storage,
    });

    await sync.checkAndUpdate(manifestFutureApp);
    expect(sync.status).toBe('incompatible');
    expect(sync.activeManifest).toBeNull();
  });
});

