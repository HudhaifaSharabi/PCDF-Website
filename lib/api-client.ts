
import { ProgramItem, ProjectItem, NewsItem, AnyItem, SuccessStoryItem } from "./types";

const FRAPPE_BASE_URL = process.env.FRAPPE_BASE_URL || "https://admin.pcfyemen.org";
const FRAPPE_AUTH_TOKEN = process.env.FRAPPE_AUTH_TOKEN;

async function fetchApi<T>(endpoint: string, params: Record<string, string> = {}): Promise<T | null> {
  const url = new URL(`${FRAPPE_BASE_URL.replace(/\/$/, "")}/api/method/simsaar_site.api.${endpoint}`);
  Object.entries(params).forEach(([key, value]) => url.searchParams.append(key, value));

  const headers: HeadersInit = {
    Accept: "application/json",
  };

  if (FRAPPE_AUTH_TOKEN) {
    headers.Authorization = FRAPPE_AUTH_TOKEN;
  }

  try {
    const res = await fetch(url.toString(), { 
        headers, 
        next: { revalidate: 60 } // Cache data for 60 seconds (ISR)
    });

    if (!res.ok) {
        console.error(`API Error ${res.status} for ${url}: ${res.statusText}`);
        return null;
    }

    const json = await res.json();
    // Frappe response structure: { message: ... }
    return json.message;
  } catch (error) {
    console.error(`Fetch error for ${url}:`, error);
    return null;
  }
}

// Helper to fix image paths
function normalizeImage(path: string | undefined): string {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  // Ensure we don't double slash
  const baseUrl = FRAPPE_BASE_URL.replace(/\/$/, "");
  const cleanPath = path.replace(/^\//, "");
  return `${baseUrl}/${cleanPath}`;
}

export const api = {
  getWebsiteCovers: async (): Promise<Record<string, string>> => {
    const data = await fetchApi<Record<string, string>>("get_website_covers");
    if (!data) return {};

    const normalized: Record<string, string> = {};
    Object.entries(data).forEach(([key, value]) => {
      normalized[key] = normalizeImage(value);
    });
    return normalized;
  },

  getContactPageData: async (): Promise<any> => {
    const data = await fetchApi<any>("get_contact_page_data");
    // Handle double-nested message object if present
    if (data && data.message && (data.message.ar || data.message.en)) {
      return data.message;
    }
    return data || null;
  },

  getPrograms: async (): Promise<ProgramItem[]> => {
    const data = await fetchApi<any[]>("get_programs_list");
    if (!Array.isArray(data)) return [];

    return data.map((item) => ({
      ...item,
      image: normalizeImage(item.image),
      date: item.creation || "2024-01-01", 
      views: item.views || item.view_count || item.visit_count || item.custom_views_count || 0,
      relatedIds: [],
      content: item.content,
    }));
  },

  getProgram: async (slug: string): Promise<ProgramItem & { projects: ProjectItem[] } | null> => {
    // Parallel fetch: get program detail AND all projects to ensure we have full data (like progress)
    const [data, allProjects] = await Promise.all([
        fetchApi<any>("get_program_detail", { slug }),
        api.getProjects()
    ]);

    if (!data) return null;

    // Map projects from the program detail, but enhance them with data from the full projects list
    const projects = (data.projects || []).map((p: any) => {
      // Find matching project in the full list
      // Assuming 'slug' or 'name' or 'id' matches. 
      // API usually returns 'name' as ID in Frappe. Let's try matching on slug or name.
      const fullProject = allProjects.find(fp => fp.slug === p.slug || fp.id === p.name || fp.id === p.id);
      
      return {
        ...p,
        image: normalizeImage(p.image),
        date: p.date || p.creation,
        content: p.content,
        views: p.views || 0,
        relatedIds: [],
        period: p.period || "",
        // Critical: Use progress from full list if available, otherwise fallback
        progress: fullProject?.progress ?? p.progress ?? 0, 
      };
    });

    return {
      ...data,
      image: normalizeImage(data.image),
      projects,
      date: data.date || "2024-01-01",
      views: data.views || data.view_count || data.visit_count || data.custom_views_count || 0,
      relatedIds: data.relatedIds || [],
    };
  },

  getProjects: async (): Promise<ProjectItem[]> => {
    const data = await fetchApi<any[]>("get_projects_list");
    if (!Array.isArray(data)) return [];

    return data.map((item) => ({
      ...item,
      image: normalizeImage(item.image),
      date: item.date || item.creation || "2024-01-01",
      views: item.views || item.view_count || item.visit_count || item.custom_views_count || 0,
      relatedIds: [],
      content: item.content,
      period: item.period || "", 
      progress: item.progress || 0, // Ensure progress is mapped
    }));
  },

  getProject: async (slug: string): Promise<ProjectItem | null> => {
    const data = await fetchApi<any>("get_project_detail", { slug });
    if (!data) return null;

    return {
      ...data,
      image: normalizeImage(data.image),
      date: data.date || data.creation || "2024-01-01",
      views: data.views || data.view_count || data.visit_count || data.custom_views_count || 0,
      relatedIds: data.relatedIds || [],
      content: data.content,
    };
  },

  getNews: async (projectId?: string): Promise<NewsItem[]> => {
    const raw = await fetchApi<any>("get_news_list");
    // Handle nested structure { message: [...] } if present
    let items = [];
    if (Array.isArray(raw)) {
        items = raw;
    } else if (raw && Array.isArray(raw.message)) {
        items = raw.message;
    }

    let mapped = items.map((item: any) => ({
      ...item,
      image: normalizeImage(item.image),
      date: item.date || item.creation || "2024-01-01",
      views: item.views || 0,
      projectId: item.projectId, // Ensure mapped
      type: "news" as const,
      relatedIds: item.relatedIds || [],
      content: item.content, // Structure matches
    }));

    if (projectId) {
        mapped = mapped.filter((n: NewsItem) => n.projectId === projectId);
    }
    return mapped;
  },

  getNewsItem: async (slug: string): Promise<NewsItem | null> => {
    const data = await fetchApi<any>("get_news_detail", { slug });
    if (!data) return null;

    // Normalize related_news images and structure
    const relatedContent = (data.related_news || []).map((r: any) => ({
        ...r,
        image: normalizeImage(r.image),
        date: r.date || r.creation || "2024-01-01",
        views: r.views || 0,
        type: 'news' as const, // Assume related are news
        content: {
            ar: {
                ...r.content?.ar,
                content: r.content?.ar?.content || "",
            },
            en: {
                ...r.content?.en,
                content: r.content?.en?.content || "",
            }
        },
    }));

    return {
      ...data,
      image: normalizeImage(data.image),
      date: data.date || data.creation || "2024-01-01",
      views: data.views || 0,
      type: "news" as const,
      relatedIds: data.relatedIds || [], 
      relatedContent, // Pass full objects
      content: data.content,
    };
  },

  getSuccessStories: async (params: { project?: string } = {}): Promise<SuccessStoryItem[]> => {
    const apiParams: Record<string, string> = {};
    if (params?.project) {
        apiParams.projectId = params.project;
        // Also add legacy/alternative names if unsure, or stick to one. 
        // User data has "projectId". Let's try that.
    }

    // Endpoint updated to get_success_stories as per user
    const data = await fetchApi<any[]>("get_success_stories", apiParams);
    
    // API might return { message: [...] } or just array. Handle both.
    let items: any[] = [];
    if (Array.isArray(data)) {
        items = data;
    // @ts-ignore
    // @ts-ignore
    } else if (data && Array.isArray(data.message)) {
    // @ts-ignore
        items = data.message;
    }

    // Filter by project (client-side fallback if API ignores param)
    if (params.project) {
        items = items.filter((item: any) => 
            item.projectId === params.project || item.project === params.project
        );
    }

    return items.map((item: any) => {
        const attachments = (item.attachments || []).map((a: any) => ({
            label: a.label || "Attachment",
            href: normalizeImage(a.href) // Ensure full URL
        }));

        return {
          ...item,
          id: item.name || item.id,
          slug: item.slug || item.name,
          image: normalizeImage(item.image),
          date: item.date || item.creation || "2024-01-01",
          views: item.views || 0,
          type: 'success-story' as const,
          projectId: item.projectId || item.project,
          content: {
            ar: {
                ...item.content?.ar,
                content: item.content?.ar?.content || "",
                contentHtml: item.content?.ar?.content || "",
                summary: item.content?.ar?.summary || item.content?.ar?.description || "",
                sector: item.content?.ar?.sector || "General",
                project: item.content?.ar?.project || "",
                governorate: item.content?.ar?.governorate || "",
                attachments: attachments,
            },
            en: {
                ...item.content?.en,
                content: item.content?.en?.content || "",
                contentHtml: item.content?.en?.content || "",
                summary: item.content?.en?.summary || item.content?.en?.description || "",
                sector: item.content?.en?.sector || "General",
                project: item.content?.en?.project || "",
                governorate: item.content?.en?.governorate || "",
                attachments: attachments,
            }
          }
        };
    });
  },

  getSuccessStory: async (slug: string): Promise<SuccessStoryItem | null> => {
    const data = await fetchApi<any>("get_success_story_detail", { slug });
    if (!data) return null;

    const attachments = (data.attachments || []).map((a: any) => ({
        label: a.label || "Attachment",
        href: normalizeImage(a.href)
    }));

    return {
      ...data,
      id: data.name || data.id,
      slug: data.slug || data.name,
      image: normalizeImage(data.image),
      date: data.date || data.creation || "2024-01-01",
      views: data.views || 0,
      type: 'success-story' as const,
      projectId: data.projectId || data.project,
      content: {
        ar: {
            ...data.content?.ar,
            content: data.content?.ar?.content || "",
            contentHtml: data.content?.ar?.content || "",
            summary: data.content?.ar?.summary || data.content?.ar?.description || "",
            sector: data.content?.ar?.sector || "General",
            project: data.content?.ar?.project || "",
            governorate: data.content?.ar?.governorate || "",
            attachments: attachments,
        },
        en: {
            ...data.content?.en,
            content: data.content?.en?.content || "",
            contentHtml: data.content?.en?.content || "",
            summary: data.content?.en?.summary || data.content?.en?.description || "",
            sector: data.content?.en?.sector || "General",
            project: data.content?.en?.project || "",
            governorate: data.content?.en?.governorate || "",
            attachments: attachments,
        }
      }
    };
  },
};
