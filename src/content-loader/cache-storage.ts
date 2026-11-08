import type { IContentStorage } from './types';

export class MemoryContentStorage implements IContentStorage {
  private store = new Map<string, ArrayBuffer>();

  async has(path: string): Promise<boolean> {
    return this.store.has(path);
  }

  async get(path: string): Promise<ArrayBuffer | null> {
    const data = this.store.get(path);
    return data ? data.slice(0) : null;
  }

  async put(path: string, data: ArrayBuffer): Promise<void> {
    this.store.set(path, data.slice(0));
  }

  async delete(path: string): Promise<void> {
    this.store.delete(path);
  }

  async keys(): Promise<string[]> {
    return Array.from(this.store.keys());
  }

  clear(): void {
    this.store.clear();
  }
}

export class BrowserCacheStorage implements IContentStorage {
  private cacheName: string;

  constructor(cacheName = 'cpns-content-v1') {
    this.cacheName = cacheName;
  }

  private async getCache(): Promise<Cache> {
    return await caches.open(this.cacheName);
  }

  async has(path: string): Promise<boolean> {
    if (typeof caches === 'undefined') return false;
    const cache = await this.getCache();
    const res = await cache.match(path);
    return !!res;
  }

  async get(path: string): Promise<ArrayBuffer | null> {
    if (typeof caches === 'undefined') return null;
    const cache = await this.getCache();
    const res = await cache.match(path);
    if (!res) return null;
    return await res.arrayBuffer();
  }

  async put(path: string, data: ArrayBuffer): Promise<void> {
    if (typeof caches === 'undefined') return;
    const cache = await this.getCache();
    const response = new Response(data, {
      headers: { 'Content-Type': 'application/octet-stream' },
    });
    await cache.put(path, response);
  }

  async delete(path: string): Promise<void> {
    if (typeof caches === 'undefined') return;
    const cache = await this.getCache();
    await cache.delete(path);
  }

  async keys(): Promise<string[]> {
    if (typeof caches === 'undefined') return [];
    const cache = await this.getCache();
    const requests = await cache.keys();
    return requests.map((req) => req.url);
  }
}

export function createDefaultContentStorage(): IContentStorage {
  if (typeof caches !== 'undefined') {
    return new BrowserCacheStorage();
  }
  return new MemoryContentStorage();
}

