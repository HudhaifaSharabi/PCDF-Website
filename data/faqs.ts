import type { Locale } from "./content";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type FaqSection = {
  id: string;
  title: string;
  description: string;
  icon: "compass" | "heart" | "globe" | "shield";
  items: FaqItem[];
};

export type FaqInfoItem = {
  label: string;
  value: string;
  description?: string;
};

export type FaqCta = {
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export type FaqContactAction = {
  id: "whatsapp" | "hotline" | "email";
  label: string;
  description: string;
  href?: string;
  value?: string;
};

export type FaqContactDialog = {
  title: string;
  description: string;
  closeLabel: string;
};

export type FaqPageContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  infoTitle: string;
  infoDescription: string;
  infoItems: FaqInfoItem[];
  topicsTitle: string;
  topicsDescription: string;
  questionsTitle: string;
  questionsDescription: string;
  questionCountLabel: string;
  contactButtonLabel: string;
  contactDialog: FaqContactDialog;
  contactActions: FaqContactAction[];
  sections: FaqSection[];
  cta: FaqCta;
};

export const faqContent: Record<Locale, FaqPageContent> = {
  en: {
    eyebrow: "Support Center",
    title: "Frequently Asked Questions",
    subtitle: "Clear answers about PCF programs, donations, and partnerships.",
    description:
      "Browse the topics below. If you do not see your question, our team is ready to help.",
    infoTitle: "Need a direct answer?",
    infoDescription:
      "Reach us through the channels below. We respond within 24-48 hours on business days.",
    infoItems: [
      {
        label: "Response time",
        value: "24-48 hours",
        description: "Sunday-Thursday, Sana'a time",
      },
      {
        label: "Email",
        value: "info@pcfyemen.org",
        description: "General inquiries",
      },
      {
        label: "Phone",
        value: "+967 1444992",
        description: "Call or WhatsApp",
      },
    ],
    topicsTitle: "Browse by topic",
    topicsDescription: "Jump to the area that matches your question.",
    questionsTitle: "Common questions",
    questionsDescription: "Select a question to reveal the answer.",
    questionCountLabel: "questions",
    contactButtonLabel: "Contact options",
    contactDialog: {
      title: "Contact options",
      description: "Choose the best way to reach our team.",
      closeLabel: "Close",
    },
    contactActions: [
      {
        id: "whatsapp",
        label: "WhatsApp",
        description: "Chat with us on WhatsApp",
        href: "https://wa.me/967776696100",
        value: "+967 776 696 100",
      },
      {
        id: "hotline",
        label: "Hotline",
        description: "Call our hotline",
        value: "+967 1444992",
      },
      {
        id: "email",
        label: "Email",
        description: "Send us an email",
        value: "info@pcfyemen.org",
      },
    ],
    sections: [
      {
        id: "programs",
        title: "Programs & Services",
        description: "How we support families and communities.",
        icon: "compass",
        items: [
          {
            id: "programs-scope",
            question: "What does PCF do in Yemen?",
            answer:
              "We deliver mental health and psychosocial support, protection services, education programs, and emergency relief for vulnerable families.",
          },
          {
            id: "programs-selection",
            question: "How do you choose the communities you serve?",
            answer:
              "We prioritize areas with the highest needs using field assessments, local partners, and safe access considerations.",
          },
          {
            id: "programs-timeline",
            question: "Do you provide both emergency and long-term support?",
            answer:
              "Yes. We respond quickly during crises and continue with recovery and resilience programs for sustainable impact.",
          },
        ],
      },
      {
        id: "donations",
        title: "Donations & Transparency",
        description: "How contributions are managed and reported.",
        icon: "heart",
        items: [
          {
            id: "donations-how",
            question: "How can I donate safely?",
            answer:
              "Use our official channels or contact us directly to confirm the most secure payment option for your location.",
          },
          {
            id: "donations-use",
            question: "How are donations allocated?",
            answer:
              "Funds go directly to field programs, with essential operational costs covered to ensure safe and accountable delivery.",
          },
          {
            id: "donations-reporting",
            question: "Do you publish impact or financial reports?",
            answer:
              "Yes. We share periodic reports and program updates with donors and partners whenever available.",
          },
        ],
      },
      {
        id: "partnerships",
        title: "Partnerships & Media",
        description: "Working with PCF and requesting information.",
        icon: "globe",
        items: [
          {
            id: "partnerships-start",
            question: "How can my organization partner with PCF?",
            answer:
              "Send us a brief overview of your organization and goals. We will schedule a call to explore collaboration opportunities.",
          },
          {
            id: "partnerships-media",
            question: "Can I request media assets or interviews?",
            answer:
              "Yes. We provide approved media kits and coordinate interviews while safeguarding beneficiaries.",
          },
          {
            id: "partnerships-volunteer",
            question: "Do you accept volunteers or interns?",
            answer:
              "We announce opportunities through our channels. You may also send your CV for future openings.",
          },
        ],
      },
      {
        id: "safeguarding",
        title: "Safeguarding & Compliance",
        description: "Policies that protect people and data.",
        icon: "shield",
        items: [
          {
            id: "safeguarding-policy",
            question: "What safeguarding policies do you follow?",
            answer:
              "We apply strict safeguarding, confidentiality, and consent standards across all programs and communications.",
          },
          {
            id: "safeguarding-legal",
            question: "How can I verify PCF's legal status?",
            answer:
              "We are a licensed NGO registered with the Ministry of Social Affairs and Labour. Documentation can be provided upon request.",
          },
        ],
      },
    ],
    cta: {
      title: "Still have a question?",
      description:
        "We are happy to help with partnerships, donations, or program details.",
      primary: { label: "Contact us", href: "mailto:info@pcfyemen.org" },
      secondary: { label: "Explore programs", href: "/programs" },
    },
  },
  ar: {
    eyebrow: "مركز الدعم",
    title: "الأسئلة الشائعة",
    subtitle: "إجابات واضحة حول برامج PCF والتبرعات والشراكات.",
    description:
      "تصفّح المواضيع أدناه. إن لم تجد سؤالك، يسعدنا مساعدتك.",
    infoTitle: "تحتاج إجابة مباشرة؟",
    infoDescription:
      "تواصل معنا عبر القنوات التالية، ونرد خلال 24-48 ساعة في أيام العمل.",
    infoItems: [
      {
        label: "وقت الاستجابة",
        value: "24-48 ساعة",
        description: "الأحد - الخميس، بتوقيت صنعاء",
      },
      {
        label: "البريد الإلكتروني",
        value: "info@pcfyemen.org",
        description: "للاستفسارات العامة",
      },
      {
        label: "الهاتف",
        value: "+967 1444992",
        description: "اتصال أو واتساب",
      },
    ],
    topicsTitle: "تصفح حسب الموضوع",
    topicsDescription: "انتقل إلى القسم الأنسب لسؤالك.",
    questionsTitle: "أكثر الأسئلة شيوعًا",
    questionsDescription: "اضغط على السؤال لعرض الإجابة.",
    questionCountLabel: "أسئلة",
    contactButtonLabel: "خيارات التواصل",
    contactDialog: {
      title: "طرق التواصل",
      description: "اختر الطريقة الأنسب للتواصل معنا.",
      closeLabel: "إغلاق",
    },
    contactActions: [
      {
        id: "whatsapp",
        label: "واتساب",
        description: "تواصل معنا مباشرة عبر واتساب",
        href: "https://wa.me/967776696100",
        value: "+967 776 696 100",
      },
      {
        id: "hotline",
        label: "الخط الساخن",
        description: "اتصل على الرقم المباشر",
        value: "+967 1444992",
      },
      {
        id: "email",
        label: "البريد الإلكتروني",
        description: "أرسل لنا رسالة بريدية",
        value: "info@pcfyemen.org",
      },
    ],
    sections: [
      {
        id: "programs",
        title: "البرامج والخدمات",
        description: "كيف ندعم الأسر والمجتمعات.",
        icon: "compass",
        items: [
          {
            id: "programs-scope",
            question: "ماذا تقدم PCF في اليمن؟",
            answer:
              "نقدّم الدعم النفسي والاجتماعي، وخدمات الحماية، وبرامج التعليم، إضافة إلى الاستجابة الطارئة للأسر الأكثر احتياجًا.",
          },
          {
            id: "programs-selection",
            question: "كيف تختارون المجتمعات التي تعملون بها؟",
            answer:
              "نحدد الأولويات وفق تقييمات ميدانية وشركاء محليين ومعايير الوصول الآمن.",
          },
          {
            id: "programs-timeline",
            question: "هل تقدمون الدعم الطارئ وطويل الأمد؟",
            answer:
              "نعم، نستجيب سريعًا أثناء الأزمات ونستمر ببرامج التعافي وبناء القدرة على الصمود.",
          },
        ],
      },
      {
        id: "donations",
        title: "التبرعات والشفافية",
        description: "كيف تُدار المساهمات وكيف يتم الإبلاغ عنها.",
        icon: "heart",
        items: [
          {
            id: "donations-how",
            question: "كيف يمكنني التبرع بأمان؟",
            answer:
              "يمكنك التبرع عبر القنوات الرسمية أو التواصل معنا لتأكيد وسيلة الدفع الأنسب.",
          },
          {
            id: "donations-use",
            question: "كيف تُخصّص التبرعات؟",
            answer:
              "تُوجّه التبرعات مباشرة للبرامج الميدانية مع تغطية التكاليف التشغيلية الضرورية لضمان التنفيذ الآمن والشفاف.",
          },
          {
            id: "donations-reporting",
            question: "هل تنشرون تقارير أثر أو تقارير مالية؟",
            answer:
              "نعم، نشارك تقارير دورية وتحديثات للبرامج مع المانحين والشركاء عند توفرها.",
          },
        ],
      },
      {
        id: "partnerships",
        title: "الشراكات والإعلام",
        description: "التعاون وطلبات المعلومات الإعلامية.",
        icon: "globe",
        items: [
          {
            id: "partnerships-start",
            question: "كيف يمكن لمؤسستنا الشراكة مع PCF؟",
            answer:
              "أرسل لنا نبذة عن الجهة والأهداف، وسننسق اجتماعًا لاستكشاف فرص التعاون.",
          },
          {
            id: "partnerships-media",
            question: "هل يمكن طلب مواد إعلامية أو مقابلات؟",
            answer:
              "نوفّر حقيبة إعلامية معتمدة وننسّق المقابلات مع الحفاظ على سلامة المستفيدين.",
          },
          {
            id: "partnerships-volunteer",
            question: "هل توجد فرص تطوع أو تدريب؟",
            answer:
              "نعلن الفرص عبر قنواتنا، ويمكنك إرسال سيرتك الذاتية للاحتفاظ بها.",
          },
        ],
      },
      {
        id: "safeguarding",
        title: "الحماية والامتثال",
        description: "سياسات حماية الأشخاص والبيانات.",
        icon: "shield",
        items: [
          {
            id: "safeguarding-policy",
            question: "ما سياسات الحماية التي تتبعونها؟",
            answer:
              "نطبّق معايير صارمة للحماية والسرية والموافقة في جميع البرامج والاتصالات.",
          },
          {
            id: "safeguarding-legal",
            question: "كيف أتحقق من الوضع القانوني لـ PCF؟",
            answer:
              "نحن منظمة غير حكومية مرخّصة ومسجّلة لدى وزارة الشؤون الاجتماعية والعمل، ويمكن تقديم الوثائق عند الطلب.",
          },
        ],
      },
    ],
    cta: {
      title: "هل لديك سؤال آخر؟",
      description:
        "يسعدنا المساعدة في الشراكات أو التبرعات أو تفاصيل البرامج.",
      primary: { label: "تواصل معنا", href: "mailto:info@pcfyemen.org" },
      secondary: { label: "استكشف البرامج", href: "/programs" },
    },
  },
};
