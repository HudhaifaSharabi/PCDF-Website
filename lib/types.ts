
export type ItemType = 'news' | 'project' | 'program';

export interface RelatedItem {
  id: string;
  type: ItemType;
}

export interface BaseItem {
  id: string;
  slug: string; // localized slug would be complex, simplified to common ID or per-locale slug
  image: string;
  date: string;
  views: number; // For "Most Popular"
  relatedIds: RelatedItem[]; // Links to other items IDs
  relatedContent?: any[]; // Full objects for related items (from API)
}

export interface LocalizedContent {
  title: string;
  type?: string;
  description: string;
  content: string; // HTML or Markdown
  beneficiaries?: string;
  beneficiaries_icon?: string;
  donor?: string;
  donor_icon?: string;
  location?: string;
  location_icon?: string;
}

// Data structure where keys are locales
export type LocalizedItem<T> = {
  [key in 'ar' | 'en']: T;
} & BaseItem;

export interface NewsItem extends BaseItem {
  type: 'news';
  projectId?: string;
  content: {
    ar: LocalizedContent;
    en: LocalizedContent;
  };
}

export interface ProjectItem extends BaseItem {
  type: 'project';
  status: 'active' | 'completed';
  period: string; // e.g. "Jan 2024 - Dec 2024"
  progress?: number; // 0-100
  content: {
    ar: LocalizedContent;
    en: LocalizedContent;
  };
}

export interface ProgramItem extends BaseItem {
  type: 'program';
  content: {
    ar: LocalizedContent;
    en: LocalizedContent;
  };
}

export interface SuccessStoryContent extends LocalizedContent {
  summary: string;
  sector: string;
  project: string;
  governorate: string;
  contentHtml: string; // Required by SuccessStoriesClient and original data type
  attachments: { label: string; href: string }[];
}

export interface SuccessStoryItem extends BaseItem {
  type: 'success-story'; // or just 'story'? Using 'success-story' to match existing if possible, or mapping
  projectId?: string;
  content: {
    ar: SuccessStoryContent;
    en: SuccessStoryContent;
  };
}

export type AnyItem = NewsItem | ProjectItem | ProgramItem | SuccessStoryItem;
