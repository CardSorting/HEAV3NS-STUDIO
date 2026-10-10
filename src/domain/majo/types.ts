/**
 * [LAYER: DOMAIN] Type definitions for MAJO v2.0 Synthetic Persona & Cloudflare Provider.
 * Conforms to HEAV3NS October 10, 2026 Executive Succession Doctrine.
 */

export type MajoContextMode = 'public' | 'executive' | 'research' | 'private' | 'custom';

export interface MajoDocumentSection {
  heading: string;
  body: string;
}

export interface MajoModularDocument {
  id: string;
  fileNumber: string;
  fileName: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  targetContexts: MajoContextMode[];
  sections: MajoDocumentSection[];
  rawText: string;
}

export type MessageRole = 'system' | 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  model?: string;
  contextMode?: MajoContextMode;
  error?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  messages: ChatMessage[];
  contextMode: MajoContextMode;
  modelId: string;
}

export interface CloudflareModelMetadata {
  id: string;
  name: string;
  provider: 'cloudflare';
  family: string;
  maxTokens: number;
  contextWindow: number;
  supportsImages: boolean;
  supportsReasoning?: boolean;
  description: string;
  tag: string;
}

export interface CloudflareConfig {
  accountId: string;
  apiToken: string;
  modelId: string;
  temperature: number;
  maxTokens: number;
  useEdgeProxy?: boolean;
}
