import type { ContentManifest } from '../schema/content';

export type SyncStatus =
  | 'idle'
  | 'checking'
  | 'downloading'
  | 'ready'
  | 'update_available'
  | 'update_downloading'
  | 'incompatible'
  | 'error';

export interface SyncProgress {
  filesCompleted: number;
  filesTotal: number;
  bytesCompleted: number;
  bytesTotal: number;
}

export interface ContentFetcher {
  fetchManifest(url?: string): Promise<ContentManifest>;
  fetchFile(path: string): Promise<ArrayBuffer>;
}

export interface IContentStorage {
  has(path: string): Promise<boolean>;
  get(path: string): Promise<ArrayBuffer | null>;
  put(path: string, data: ArrayBuffer): Promise<void>;
  delete(path: string): Promise<void>;
  keys(): Promise<string[]>;
}
