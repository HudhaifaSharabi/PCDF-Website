export type JobPosting = {
  id: string;
  title: { ar: string; en: string };
  location: { ar: string; en: string };
  type: { ar: string; en: string };
  department: { ar: string; en: string };
  summary: { ar: string; en: string };
  applyEmail: string;
  deadline?: string;
};

export const jobs: JobPosting[] = [
  {
    id: "job-1",
    title: { ar: "منسق/ة برنامج تعليم", en: "Education Program Coordinator" },
    location: { ar: "عدن", en: "Aden" },
    type: { ar: "دوام كامل", en: "Full-time" },
    department: { ar: "التعليم", en: "Education" },
    summary: {
      ar: "قيادة تنفيذ الأنشطة التعليمية ومتابعة جودة التنفيذ والتقارير.",
      en: "Lead education activities delivery and ensure quality reporting.",
    },
    applyEmail: "jobs@pcfyemen.org",
    deadline: "2024-07-15",
  },
  {
    id: "job-2",
    title: { ar: "أخصائي/ة حماية", en: "Protection Officer" },
    location: { ar: "تعز", en: "Taiz" },
    type: { ar: "دوام كامل", en: "Full-time" },
    department: { ar: "الحماية", en: "Protection" },
    summary: {
      ar: "تنفيذ أنشطة الحماية ودعم الحالات وفق المعايير.",
      en: "Deliver protection activities and case support per standards.",
    },
    applyEmail: "jobs@pcfyemen.org",
    deadline: "2024-07-20",
  },
  {
    id: "job-3",
    title: { ar: "مسؤول/ة لوجستيات", en: "Logistics Officer" },
    location: { ar: "صنعاء", en: "Sana'a" },
    type: { ar: "دوام كامل", en: "Full-time" },
    department: { ar: "الدعم التشغيلي", en: "Operations" },
    summary: {
      ar: "إدارة المشتريات والنقل وفق السياسات الداخلية.",
      en: "Manage procurement and transport per internal policies.",
    },
    applyEmail: "jobs@pcfyemen.org",
    deadline: "2024-07-28",
  },
];

export const getAllJobs = () => jobs;
