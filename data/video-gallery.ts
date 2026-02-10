export type VideoItem = {
  id: string;
  title: { ar: string; en: string };
  description?: { ar: string; en: string };
  youtubeId: string;
  date?: string;
};

export const videoGallery: VideoItem[] = [
  {
    id: "video-1",
    youtubeId: "dQw4w9WgXcQ",
    title: {
      ar: "زيارة ميدانية ودعم مجتمعي",
      en: "Field visit and community support",
    },
    description: {
      ar: "لمحات من عمل فرقنا في الميدان.",
      en: "Highlights from our field teams.",
    },
    date: "2024-06-12",
  },
  {
    id: "video-2",
    youtubeId: "VYOjWnS4cMY",
    title: {
      ar: "برنامج التعليم الآمن",
      en: "Safe learning program",
    },
    description: {
      ar: "قصص قصيرة من داخل الفصول.",
      en: "Short stories from classrooms.",
    },
    date: "2024-05-20",
  },
  {
    id: "video-3",
    youtubeId: "kXYiU_JCYtU",
    title: {
      ar: "عيادات متنقلة",
      en: "Mobile clinics",
    },
    description: {
      ar: "رعاية صحية تصل إلى الأبعد.",
      en: "Healthcare that reaches the farthest.",
    },
    date: "2024-04-18",
  },
];

export const getAllVideos = () => videoGallery;
