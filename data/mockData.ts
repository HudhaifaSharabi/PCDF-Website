import { NewsItem, ProjectItem, ProgramItem, AnyItem } from "../lib/types";

export const mockNews: NewsItem[] = [
  {
    id: "news-1",
    slug: "launching-education-initiative",
    date: "2024-05-01",
    type: "news",
    projectId: "school-rehabilitation-sanaa",
    views: 1250,
    image: "/yemen-young-girls-hero.jpg",
    relatedIds: [
      { id: "program-1", type: "program" },
      { id: "project-1", type: "project" },
    ],
    content: {
      en: {
        title: "Launching New Education Initiative",
        description:
          "We are proud to announce a new program to support students.",
        content: "<p>Full details about the education initiative...</p>",
      },
      ar: {
        title: "إطلاق مبادرة تعليمية جديدة",
        description: "نحن فخورون بالإعلان عن برنامج جديد لدعم الطلاب.",
        content: "<p>تفاصيل كاملة حول المبادرة التعليمية...</p>",
      },
    },
  },
  {
    id: "news-2",
    slug: "health-campaign-success",
    date: "2024-04-15",
    type: "news",
    projectId: "project-2",
    views: 980,
    image: "/images/problem/health.svg",
    relatedIds: [{ id: "program-2", type: "program" }],
    content: {
      en: {
        title: "Health Campaign Reaches Thousands",
        description:
          "Our mobile clinics have treated over 5000 patients this month.",
        content: "<p>Report on the health campaign success...</p>",
      },
      ar: {
        title: "حملة صحية تصل للآلاف",
        description: "عياداتنا المتنقلة عالجت أكثر من 5000 مريض هذا الشهر.",
        content: "<p>تقرير حول نجاح الحملة الصحية...</p>",
      },
    },
  },
  {
    id: "news-3",
    slug: "community-partnership",
    date: "2024-03-20",
    type: "news",
    projectId: "project-3",
    views: 450,
    image: "/images/problem/protection.svg",
    relatedIds: [{ id: "project-3", type: "project" }],
    content: {
      en: {
        title: "New Community Partnership",
        description:
          "Partnering with local leaders to improved protection services.",
        content: "<p>Details on the partnership...</p>",
      },
      ar: {
        title: "شراكة مجتمعية جديدة",
        description: "الشراكة مع القادة المحليين لتحسين خدمات الحماية.",
        content: "<p>تفاصيل حول الشراكة...</p>",
      },
    },
  },
];

const newsImages = [
  "/images/problem/education.svg",
  "/images/problem/health.svg",
  "/images/problem/protection.svg",
];

const extraNews: NewsItem[] = Array.from({ length: 27 }, (_, idx) => {
  const number = idx + 4;
  const day = String(((number - 1) % 28) + 1).padStart(2, "0");

  return {
    id: `news-${number}`,
    slug: `news-update-${number}`,
    type: "news",
    projectId: `project-${(number % 3) + 1}`,
    date: `2024-06-${day}`,
    views: 900 + number * 17,
    image: newsImages[number % newsImages.length],
    relatedIds: [],
    content: {
      en: {
        title: `News update ${number}`,
        description: `Summary of news update ${number}.`,
        content: `<p>Details for news update ${number}...</p>`,
      },
      ar: {
        title: `AR News update ${number}`,
        description: `AR summary for news update ${number}.`,
        content: `<p>AR details for news update ${number}...</p>`,
      },
    },
  };
});

mockNews.push(...extraNews);

export const mockProjects: ProjectItem[] = [
  {
    id: "project-1",
    slug: "school-rehabilitation-sanaa",
    type: "project",
    status: "active",
    date: "2024-01-10",
    period: "Jan 2024 - Dec 2024",
    views: 3200,
    image: "/images/problem/education.svg",
    relatedIds: [
      { id: "news-1", type: "news" },
      { id: "program-1", type: "program" },
    ],
    content: {
      en: {
        title: "School Rehabilitation in Sana'a",
        description: "Rebuilding 5 schools damaged by conflict.",
        content: "<p>Project details and timeline...</p>",
      },
      ar: {
        title: "إعادة تأهيل المدارس في صنعاء",
        description: "إعادة بناء 5 مدارس تضررت من النزاع.",
        content: "<p>تفاصيل المشروع والجدول الزمني...</p>",
      },
    },
  },
  {
    id: "project-2",
    slug: "mobile-clinics-tiaz",
    type: "project",
    status: "active",
    date: "2024-02-01",
    period: "Feb 2024 - Feb 2025",
    views: 2800,
    image: "/images/problem/health.svg",
    relatedIds: [
      { id: "news-2", type: "news" },
      { id: "program-2", type: "program" },
    ],
    content: {
      en: {
        title: "Mobile Clinics in Taiz",
        description: "Deploying 10 mobile units to rural areas.",
        content: "<p>Operational plan for clinics...</p>",
      },
      ar: {
        title: "عيادات متنقلة في تعز",
        description: "نشر 10 وحدات متنقلة في المناطق الريفية.",
        content: "<p>الخطة التشغيلية للعيادات...</p>",
      },
    },
  },
  {
    id: "project-3",
    slug: "women-empowerment-hodeidah",
    type: "project",
    status: "completed",
    date: "2023-11-15",
    period: "Nov 2023 - Nov 2024",
    views: 1500,
    image: "/images/problem/protection.svg",
    relatedIds: [{ id: "news-3", type: "news" }],
    content: {
      en: {
        title: "Women Empowerment in Hodeidah",
        description: "Vocational training for 200 women.",
        content: "<p>Impact assessment and stories...</p>",
      },
      ar: {
        title: "تمكين المرأة في الحديدة",
        description: "تدريب مهني لـ 200 امرأة.",
        content: "<p>تقييم الأثر والقصص...</p>",
      },
    },
  },
];

const projectImages = [
  "/images/problem/education.svg",
  "/images/problem/health.svg",
  "/images/problem/protection.svg",
];

const extraProjects: ProjectItem[] = Array.from({ length: 27 }, (_, idx) => {
  const number = idx + 4;
  const day = String(((number - 1) % 28) + 1).padStart(2, "0");

  return {
    id: `project-${number}`,
    slug: `project-${number}`,
    type: "project",
    status: number % 2 === 0 ? "active" : "completed",
    date: `2024-05-${day}`,
    period: `May 2024 - Aug 2024`,
    views: 1500 + number * 23,
    image: projectImages[number % projectImages.length],
    relatedIds: [],
    content: {
      en: {
        title: `Project update ${number}`,
        description: `Overview for project ${number}.`,
        content: `<p>Details for project ${number}...</p>`,
      },
      ar: {
        title: `AR Project update ${number}`,
        description: `AR overview for project ${number}.`,
        content: `<p>AR details for project ${number}...</p>`,
      },
    },
  };
});

mockProjects.push(...extraProjects);

export const mockPrograms: ProgramItem[] = [
  {
    id: "program-1",
    slug: "education-for-all",
    type: "program",
    date: "2020-01-01",
    views: 5000,
    image: "/images/problem/education.svg",
    relatedIds: [
      { id: "project-1", type: "project" },
      { id: "news-1", type: "news" },
    ],
    content: {
      en: {
        title: "Education For All",
        description: "Ensure inclusive and equitable quality education.",
        content: "<p>Long term goals and strategy...</p>",
      },
      ar: {
        title: "التعليم للجميع",
        description: "ضمان التعليم الجيد الشامل والمنصف.",
        content: "<p>الأهداف والاستراتيجية طويلة المدى...</p>",
      },
    },
  },
  {
    id: "program-2",
    slug: "health-and-nutrition",
    type: "program",
    date: "2019-06-01",
    views: 4800,
    image: "/images/problem/health.svg",
    relatedIds: [
      { id: "project-2", type: "project" },
      { id: "news-2", type: "news" },
    ],
    content: {
      en: {
        title: "Health & Nutrition",
        description: "Improve health outcomes for vulnerable groups.",
        content: "<p>Health program framework...</p>",
      },
      ar: {
        title: "الصحة والتغذية",
        description: "تحسين النتائج الصحية للفئات الضعيفة.",
        content: "<p>إطار البرنامج الصحي...</p>",
      },
    },
  },
  {
    id: "program-3",
    slug: "protection-shell",
    type: "program",
    date: "2021-03-01",
    views: 3000,
    image: "/images/problem/protection.svg",
    relatedIds: [],
    content: {
      en: {
        title: "Protection Shell",
        description: "Safeguarding rights and dignity.",
        content: "<p>Protection protocols...</p>",
      },
      ar: {
        title: "غلاف الحماية",
        description: "صون الحقوق والكرامة.",
        content: "<p>بروتوكولات الحماية...</p>",
      },
    },
  },
];

const programImages = [
  "/images/problem/education.svg",
  "/images/problem/health.svg",
  "/images/problem/protection.svg",
];

const extraPrograms: ProgramItem[] = Array.from({ length: 27 }, (_, idx) => {
  const number = idx + 4;
  const day = String(((number - 1) % 28) + 1).padStart(2, "0");

  return {
    id: `program-${number}`,
    slug: `program-${number}`,
    type: "program",
    date: `2024-04-${day}`,
    views: 1200 + number * 19,
    image: programImages[number % programImages.length],
    relatedIds: [],
    content: {
      en: {
        title: `Program update ${number}`,
        description: `Overview for program ${number}.`,
        content: `<p>Details for program ${number}...</p>`,
      },
      ar: {
        title: `AR Program update ${number}`,
        description: `AR overview for program ${number}.`,
        content: `<p>AR details for program ${number}...</p>`,
      },
    },
  };
});

mockPrograms.push(...extraPrograms);

export const getAllNews = () => mockNews;
export const getAllProjects = () => mockProjects;
export const getAllPrograms = () => mockPrograms;

export const getItemById = (id: string): AnyItem | undefined => {
  return [...mockNews, ...mockProjects, ...mockPrograms].find(
    (i) => i.id === id,
  );
};

export const getItemsByIds = (ids: string[]): AnyItem[] => {
  return [...mockNews, ...mockProjects, ...mockPrograms].filter((i) =>
    ids.includes(i.id),
  );
};
