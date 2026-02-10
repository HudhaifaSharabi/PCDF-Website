export type DocumentItem = {
  id: string;
  title: { ar: string; en: string };
  description?: { ar: string; en: string };
  category: { ar: string; en: string; key: string };
  fileUrl: string;
  date?: string;
  thumbnail?: string;
};

export const documents: DocumentItem[] = [
  {
    id: "doc-annual-2023",
    title: { ar: "التقرير السنوي 2023", en: "Annual Report 2023" },
    description: {
      ar: "أبرز النتائج والإنجازات خلال العام.",
      en: "Key results and achievements for the year.",
    },
    category: { ar: "التقارير السنوية", en: "Annual Reports", key: "annual" },
    fileUrl: "/files/annual-report-2023.pdf",
    date: "2024-01-15",
  },
  {
    id: "doc-annual-2022",
    title: { ar: "التقرير السنوي 2022", en: "Annual Report 2022" },
    description: {
      ar: "ملخص الأداء والبرامج.",
      en: "Performance and programs summary.",
    },
    category: { ar: "التقارير السنوية", en: "Annual Reports", key: "annual" },
    fileUrl: "/files/annual-report-2022.pdf",
    date: "2023-01-20",
  },
  {
    id: "doc-guidelines",
    title: { ar: "سياسات الحماية", en: "Protection Guidelines" },
    description: {
      ar: "سياسات وإجراءات أساسية للحماية.",
      en: "Core protection policies and procedures.",
    },
    category: { ar: "ملفات", en: "Files", key: "files" },
    fileUrl: "/files/protection-guidelines.pdf",
    date: "2024-02-05",
  },
  {
    id: "doc-safeguarding",
    title: { ar: "ميثاق الحماية", en: "Safeguarding Charter" },
    description: {
      ar: "ميثاق التزام الحماية والنزاهة.",
      en: "Safeguarding and integrity charter.",
    },
    category: { ar: "ملفات", en: "Files", key: "files" },
    fileUrl: "/files/safeguarding-charter.pdf",
    date: "2024-03-10",
  },
  {
    id: "doc-awareness-1",
    title: { ar: "مطوية التوعية بالحماية", en: "Protection Awareness Brochure" },
    description: {
      ar: "معلومات أساسية عن التوعية بالحماية.",
      en: "Key awareness messages on protection.",
    },
    category: { ar: "مطويات توعوية", en: "Awareness Brochures", key: "brochures" },
    fileUrl: "/files/awareness-brochure-protection.pdf",
    date: "2024-04-01",
  },
  {
    id: "doc-awareness-2",
    title: { ar: "مطوية الدعم النفسي", en: "Psychosocial Support Brochure" },
    description: {
      ar: "إرشادات مختصرة للدعم النفسي.",
      en: "Quick guidance on psychosocial support.",
    },
    category: { ar: "مطويات توعوية", en: "Awareness Brochures", key: "brochures" },
    fileUrl: "/files/awareness-brochure-mhpss.pdf",
    date: "2024-04-15",
  },
];

export const getAllDocuments = () => documents;
