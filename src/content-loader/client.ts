import type {
  ContentManifest,
  ModuleContent,
  TopicContent,
  QuestionCompiled,
  QuestionIndexEntry,
  ExamProfile,
  SkbProfile,
  LabSource,
} from '../schema/content';

const defaultBaseUrl =
  typeof window !== 'undefined'
    ? ((import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/').replace(/\/$/, '') +
      '/content'
    : './content';

export class ContentClient {
  private baseContentUrl: string;
  private manifest: ContentManifest | null = null;
  private cache: Map<string, unknown> = new Map();

  constructor(baseContentUrl = defaultBaseUrl) {
    this.baseContentUrl = baseContentUrl;
  }

  public async getManifest(): Promise<ContentManifest> {
    if (this.manifest) return this.manifest;

    const res = await fetch(`${this.baseContentUrl}/manifest.json`);
    if (!res.ok) {
      throw new Error(`Gagal memuat manifest konten: ${res.statusText}`);
    }
    this.manifest = await res.json();
    return this.manifest!;
  }

  private async fetchChunk<T>(kind: string, topicId?: string, moduleId?: string): Promise<T> {
    const manifest = await this.getManifest();
    const file = manifest.files.find((f) => {
      if (f.kind !== kind) return false;
      if (topicId) {
        if (f.topic_id !== topicId) return false;
      } else if (f.topic_id && kind !== 'questions') {
        return false;
      }
      if (moduleId) {
        if (f.module_id !== moduleId) return false;
      } else if (f.module_id && kind !== 'questions') {
        return false;
      }
      return true;
    });

    if (!file) {
      throw new Error(
        `Chunk tidak ditemukan untuk kind='${kind}' topic='${topicId}' module='${moduleId}'`
      );
    }

    const cacheKey = file.path;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey) as T;
    }

    const res = await fetch(`${this.baseContentUrl}/${file.path}`);
    if (!res.ok) {
      throw new Error(`Gagal mengambil ${file.path}: ${res.statusText}`);
    }
    const data: T = await res.json();
    this.cache.set(cacheKey, data);
    return data;
  }

  public async getModules(): Promise<ModuleContent[]> {
    return this.fetchChunk<ModuleContent[]>('modules');
  }

  public async getModule(moduleId: string): Promise<ModuleContent | null> {
    try {
      return await this.fetchChunk<ModuleContent>('modules', undefined, moduleId);
    } catch {
      const all = await this.getModules();
      return all.find((m) => m.module_id === moduleId) ?? null;
    }
  }

  public async getTopics(): Promise<TopicContent[]> {
    return this.fetchChunk<TopicContent[]>('topics');
  }

  public async getTopic(topicId: string): Promise<TopicContent | null> {
    try {
      return await this.fetchChunk<TopicContent>('topics', topicId);
    } catch {
      const all = await this.getTopics();
      return all.find((t) => t.topic_id === topicId) ?? null;
    }
  }

  public async getQuestionsForTopic(topicId: string): Promise<QuestionCompiled[]> {
    return this.fetchChunk<QuestionCompiled[]>('questions', topicId);
  }

  public async fetchByPattern<T>(pattern: string | RegExp): Promise<T> {
    const manifest = await this.getManifest();
    const file = manifest.files.find((f) =>
      typeof pattern === 'string' ? f.path.includes(pattern) : pattern.test(f.path)
    );
    if (!file) {
      throw new Error(`Chunk tidak ditemukan untuk pola: ${pattern}`);
    }

    const cacheKey = file.path;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey) as T;
    }

    const res = await fetch(`${this.baseContentUrl}/${file.path}`);
    if (!res.ok) {
      throw new Error(`Gagal mengambil ${file.path}: ${res.statusText}`);
    }
    const data: T = await res.json();
    this.cache.set(cacheKey, data);
    return data;
  }

  public async getLabs(): Promise<LabSource[]> {
    return this.fetchByPattern<LabSource[]>('.labs.json');
  }

  public async getSearchIndex(): Promise<unknown> {
    return this.fetchByPattern<unknown>('.search.json');
  }

  public async getQuestionIndex(): Promise<QuestionIndexEntry[]> {
    return this.fetchChunk<QuestionIndexEntry[]>('qindex');
  }

  public async getMeta(): Promise<Record<string, unknown>> {
    return this.fetchByPattern<Record<string, unknown>>('.meta.json');
  }

  public async getConfig(): Promise<{
    exam_profiles?: ExamProfile[];
    skb_profiles?: SkbProfile[];
    position_topic_map?: Record<string, unknown>;
  }> {
    return this.fetchByPattern<{
      exam_profiles?: ExamProfile[];
      skb_profiles?: SkbProfile[];
      position_topic_map?: Record<string, unknown>;
    }>('.config.json');
  }
}

export const contentClient = new ContentClient();
