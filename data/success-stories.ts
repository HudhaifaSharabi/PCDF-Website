export type SuccessStoryContent = {
  title: string;
  summary: string;
  sector: string;
  project: string;
  governorate: string;
  contentHtml: string;
  attachments: { label: string; href: string }[];
};

export type SuccessStory = {
  id: string;
  slug: string;
  image: string;
  date: string;
  projectId?: string;
  content: {
    en: SuccessStoryContent;
    ar: SuccessStoryContent;
  };
};

export const successStories: SuccessStory[] = [
  {
    id: "success-1",
    slug: "safe-learning-aden",
    projectId: "school-rehabilitation-sanaa",
    image: "/images/stories/amina.jpg",
    date: "2024-06-02",
    content: {
      en: {
        title: "Safe learning spaces in Aden",
        summary:
          "A new learning center reopened with psychosocial support and community-led safety plans.",
        sector: "Education",
        project: "Back-to-Learning",
        governorate: "Aden",
        contentHtml:
          "<p>PCF restored a safe learning environment for children affected by conflict. The program combined remedial classes with psychosocial support and community engagement.</p><p>Local teams trained facilitators and introduced child-friendly learning materials to improve attendance and wellbeing.</p>",
        attachments: [
          { label: "Impact brief (PDF)", href: "/files/success-aden-brief.pdf" },
          { label: "Photos pack (ZIP)", href: "/files/success-aden-photos.zip" },
        ],
      },
      ar: {
        title: "مساحات تعلم آمنة في عدن",
        summary:
          "إعادة افتتاح مركز تعليمي مع دعم نفسي وخطة أمان يقودها المجتمع.",
        sector: "التعليم",
        project: "العودة للتعلم",
        governorate: "عدن",
        contentHtml:
          "<p>استعادت المؤسسة بيئة تعلم آمنة للأطفال المتأثرين بالنزاع عبر دمج التعليم التعويضي مع الدعم النفسي والتواصل المجتمعي.</p><p>قام الفريق المحلي بتدريب الميسرين وتوفير مواد تعليمية صديقة للطفل لتعزيز الحضور والرفاه.</p>",
        attachments: [
          { label: "ملخص الأثر (PDF)", href: "/files/success-aden-brief.pdf" },
          { label: "حزمة الصور (ZIP)", href: "/files/success-aden-photos.zip" },
        ],
      },
    },
  },
  {
    id: "success-2",
    slug: "mobile-clinics-taiz",
    projectId: "mobile-clinics-tiaz",
    image: "/images/stories/omar.jpg",
    date: "2024-05-18",
    content: {
      en: {
        title: "Mobile clinics reach remote villages",
        summary:
          "Ten mobile teams delivered primary care and referrals in underserved areas.",
        sector: "Health",
        project: "Mobile Clinics",
        governorate: "Taiz",
        contentHtml:
          "<p>PCF deployed mobile clinics to remote villages, providing primary care, maternal health services, and referrals.</p><p>Community volunteers supported outreach and ensured continuity of care.</p>",
        attachments: [
          { label: "Service report (PDF)", href: "/files/success-taiz-report.pdf" },
        ],
      },
      ar: {
        title: "عيادات متنقلة تصل القرى النائية",
        summary:
          "عشر فرق متنقلة قدمت الرعاية الأولية والإحالات في المناطق الأقل خدمة.",
        sector: "الصحة",
        project: "العيادات المتنقلة",
        governorate: "تعز",
        contentHtml:
          "<p>نفذت المؤسسة عيادات متنقلة إلى القرى النائية لتقديم الرعاية الأولية وخدمات صحة الأم والإحالات.</p><p>ساهم متطوعون من المجتمع في التوعية وضمان استمرارية الخدمة.</p>",
        attachments: [
          { label: "تقرير الخدمات (PDF)", href: "/files/success-taiz-report.pdf" },
        ],
      },
    },
  },
  {
    id: "success-3",
    slug: "women-empowerment-hodeidah",
    projectId: "women-empowerment-hodeidah",
    image: "/images/stories/lina.jpg",
    date: "2024-04-22",
    content: {
      en: {
        title: "Women’s empowerment in Hodeidah",
        summary:
          "Vocational training and small grants helped women launch micro-businesses.",
        sector: "Protection",
        project: "Women’s Empowerment",
        governorate: "Hodeidah",
        contentHtml:
          "<p>PCF delivered vocational training combined with small grants to help women start micro-businesses.</p><p>Graduates reported improved income stability and community resilience.</p>",
        attachments: [
          { label: "Training outcomes (PDF)", href: "/files/success-hodeidah-outcomes.pdf" },
        ],
      },
      ar: {
        title: "تمكين النساء في الحديدة",
        summary:
          "تدريب مهني ومنح صغيرة ساعدت النساء على إطلاق مشاريع مصغرة.",
        sector: "الحماية",
        project: "تمكين النساء",
        governorate: "الحديدة",
        contentHtml:
          "<p>قدمت المؤسسة تدريباً مهنياً مع منح صغيرة لمساعدة النساء على بدء مشاريع مصغرة.</p><p>أفادت المستفيدات بتحسن الدخل وتعزيز صمود المجتمع.</p>",
        attachments: [
          { label: "نتائج التدريب (PDF)", href: "/files/success-hodeidah-outcomes.pdf" },
        ],
      },
    },
  },
];

export const getAllSuccessStories = () => successStories;

export const getSuccessStoryBySlug = (slug: string) =>
  successStories.find((story) => story.slug === slug || story.id === slug);
