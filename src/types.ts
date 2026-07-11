export interface PaperAnalysis {
  tldr: string;
  detailedSummary: string;
  technicalSummary: string;
  contradictions: string;
  gaps: string;
  noveltyScore: number;
  experimentPlan: string;
  reviewComments: string;
}

export interface Paper {
  id: string;
  title: string;
  authors: string[];
  venue?: string;
  year?: number;
  abstract: string;
  url?: string;
  type: 'peer-reviewed' | 'preprint' | 'news' | 'book';
  tldr: string;
  analysis?: PaperAnalysis;
}

export interface Report {
  id: string;
  title: string;
  type: 'literature_review' | 'novelty_analysis' | 'experiment_plan' | 'ai_review';
  content: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  citations?: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  papers: Paper[];
  reports: Report[];
  chats: ChatMessage[];
  idea: string;
}
