import { AutoPosterService } from '@/services/auto-poster.service'
import { Post } from './posts'

export interface AutoPosterTopic {
  id: string
  keyword: string
  category: string
  tags: string[]
  status: 'queued' | 'completed' | 'failed'
  lastGeneratedAt?: string
}

export interface AutoPosterHistory {
  timestamp: string
  action: string
  postId?: string
  topic: string
  status: 'SUCCESS' | 'ERROR'
  modelUsed?: string
  error?: string
}

export interface AutoPosterConfig {
  enabled: boolean
  cronSchedule: string
  secretKey: string
  aiProvider: 'gemini' | 'openai'
  apiKey?: string
  openaiApiKey?: string
  language: 'vi' | 'en'
  autoPublish: boolean
  authorName: string
  authorRole: string
  authorAvatar: string
  topics: AutoPosterTopic[]
  history: AutoPosterHistory[]
}

export async function getAutoPosterConfig(): Promise<AutoPosterConfig> {
  const config = await AutoPosterService.getConfig()
  return {
    enabled: config.enabled,
    cronSchedule: config.cronSchedule,
    secretKey: config.secretKey,
    aiProvider: (config.aiProvider as 'gemini' | 'openai') || 'gemini',
    apiKey: config.apiKey || process.env.GEMINI_API_KEY || '',
    openaiApiKey: config.openaiApiKey || process.env.OPENAI_API_KEY || '',
    language: config.language,
    autoPublish: config.autoPublish,
    authorName: config.authorName,
    authorRole: config.authorRole,
    authorAvatar: config.authorAvatar,
    topics: config.topics.map(t => ({
      id: t.id,
      keyword: t.keyword,
      category: t.category,
      tags: t.tags,
      status: t.status,
      lastGeneratedAt: t.lastGeneratedAt ? new Date(t.lastGeneratedAt).toISOString() : undefined,
    })),
    history: config.history.map(h => ({
      timestamp: new Date(h.timestamp).toISOString(),
      action: h.action,
      postId: h.postId,
      topic: h.topic,
      status: h.status,
      modelUsed: h.modelUsed,
      error: h.error,
    })),
  }
}

export async function saveAutoPosterConfig(updates: Partial<AutoPosterConfig>): Promise<AutoPosterConfig> {
  await AutoPosterService.updateConfig(updates as Record<string, unknown>)
  return await getAutoPosterConfig()
}

export async function executeAutoPost(topicInput?: { keyword: string; category?: string; tags?: string[] }): Promise<Post> {
  return (await AutoPosterService.executeAutoPost(topicInput)) as unknown as Post
}
