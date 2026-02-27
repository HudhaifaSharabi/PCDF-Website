export type Locale = "en" | "ar";

export type HomeHeroId =
  | "relief"
  | "community"
  | "media"
  | "immersive"
  | "humanity";

type NavLink = {
  label: string;
  href: string;
};

type NavHomeSection = {
  id: HomeHeroId;
  label: string;
};

type ProblemCard = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

type PlanStep = {
  title: string;
  description: string;
};

type Story = {
  name: string;
  role: string;
  quote: string;
  image: string;
};

type GuideImage = {
  src: string;
  alt: string;
};

type ImpactStat = {
  label: string;
  value: number;
  suffix?: string;
};

type Partner = {
  name: string;
  logo: string;
};

export type FooterLinkGroup = {
  title: string;
  links: { label: string; href: string }[];
};

export type VideoItem = {
  id: string;
  title: string;
  image: string;
  link: string;
};

export type SiteContent = {
  languageName: string;
  hero: {
    preheading: string;
    heading: string;
    description: string;
    primaryCta: string;
    primaryCtaHref: string;
    secondaryCta: string;
    secondaryCtaHref: string;
    trustNote: string;
  };
  heroMedia: {
    preheading: string;
    heading: string;
    description: string;
    primaryCta: string;
    primaryCtaHref: string;
    secondaryCta: string;
    secondaryCtaHref: string;
    trustNote: string;
    videoUrl: string;
    videoPoster: string;
    features: { title: string; description: string }[];
  };
  heroImmersive: {
    preheading: string;
    heading: string;
    description: string;
    primaryCta: string;
    primaryCtaHref: string;
    secondaryCta: string;
    secondaryCtaHref: string;
    trustNote: string;
    backgroundVideo: string;
    backgroundPoster: string;
    keyMoments: { title: string; description: string }[];
  };
  heroHuman: {
    preheading: string;
    heading: string;
    description: string;
    primaryCta: string;
    primaryCtaHref: string;
    secondaryCta: string;
    secondaryCtaHref: string;
    trustNote: string;
    backgroundImage: string;
    spotlightImage: string;
    highlights: { title: string; description: string }[];
  };
  heroAlternate: {
    preheading: string;
    heading: string;
    description: string;
    primaryCta: string;
    primaryCtaHref: string;
    trustNote: string;
    backgroundImage: string;
    backgroundAlt: string;
    highlights: { title: string; description: string }[];
  };
  nav: {
    links: NavLink[];
    donate: string;
    guide: string;
    homeGroupLabel: string;
    homeSections: NavHomeSection[];
  };
  problem: {
    heading: string;
    description: string;
    cards: ProblemCard[];
  };
  plan: {
    heading: string;
    description: string;
    steps: PlanStep[];
  };
  guide: {
    heading: string;
    empathy: string;
    authority: string;
    quote: { text: string; attribution: string };
    stats: string[];
    about: { title: string; description: string; highlight?: string };
    vision: string;
    mission: string;
    values: string[];
  };
  success: {
    heading: string;
    description: string;
    stories: Story[];
  };
  impact: {
    heading: string;
    description: string;
    stats: ImpactStat[];
  };
  partners: {
    heading: string;
    description: string;
    partners: Partner[];
  };
  videos: {
    heading: string;
    items: VideoItem[];
  };
  successBanner: {
    heading: string;
    subtitle: string;
    image: string;
  };
  cta: {
    heading: string;
    description: string;
    action: string;
  };
  footer: {
    tagline: string;
    contact: {
      title: string;
      phone: string;
      email: string;
      address: string;
    };
    followUs: string;
    rights: string;
    links: FooterLinkGroup[];
  };
};

const enContent: SiteContent = {
  languageName: "English",
  hero: {
    preheading: "With dignity and humanity",
    heading: "Bringing life back to Yemen’s wounded hearts",
    description:
      "In Yemen, war has scarred minds as much as homes. PCF Yemen stands beside families, offering mental health care, child protection, and education that opens doors to a new beginning.",
    primaryCta: "Donate Now",
    primaryCtaHref: "/contact",
    secondaryCta: "Explore Programs",
    secondaryCtaHref: "#programs",
    trustNote: "Women-led • Licensed NGO • Transparent impact",
  },
  heroMedia: {
    preheading: "From the field",
    heading: "See hope being rebuilt",
    description:
      "Weekly updates from our mental health centers, real stories from children and women, and visual reports showing exactly where your support goes.",
    primaryCta: "Watch Updates",
    primaryCtaHref: "#media-brief",
    secondaryCta: "Download Media Kit",
    secondaryCtaHref: "https://pcfyemen.org/media-kit",
    trustNote: "All updates verified within the last 30 days.",
    videoUrl: "https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4",
    videoPoster: "/hero-bg.svg",
    features: [
      {
        title: "1-minute impact",
        description: "Short updates ready to share with donors and partners.",
      },
      {
        title: "Bilingual access",
        description: "Switch instantly between Arabic and English captions.",
      },
      {
        title: "Downloadable visuals",
        description: "High-quality field images available anytime.",
      },
    ],
  },
  heroImmersive: {
    preheading: "Visible impact",
    heading: "Follow your support in real time",
    description:
      "From a child’s counseling session to a classroom opening, track how your donation becomes real change through interactive dashboards.",
    primaryCta: "View Impact Dashboard",
    primaryCtaHref: "#impact",
    secondaryCta: "Request Live Demo",
    secondaryCtaHref: "https://pcfyemen.org/demo",
    trustNote: "Best experience on modern browsers.",
    backgroundVideo:
      "https://storage.googleapis.com/coverr-main/mp4/FootVolcano.mp4",
    backgroundPoster: "/hero-bg.svg",
    keyMoments: [
      {
        title: "Map of hope",
        description: "Explore the governorates where we operate today.",
      },
      {
        title: "Live metrics",
        description:
          "Counseling sessions, protected children, enrolled students — updated instantly.",
      },
      {
        title: "Ready to share",
        description: "Export visuals and reports for partners or media.",
      },
    ],
  },
  heroHuman: {
    preheading: "Real stories",
    heading: "Faces of resilience and hope",
    description:
      "Behind every number is a story: a mother regaining her smile, a child finding safety, a community breathing again. This is the Yemen we are building together.",
    primaryCta: "Read Stories",
    primaryCtaHref: "#stories",
    secondaryCta: "Download Press Pack",
    secondaryCtaHref: "https://pcfyemen.org/press-pack",
    trustNote: "All stories documented with consent.",
    backgroundImage: "/pcf-human-stories.jpg",
    spotlightImage: "/pcf-human-stories.jpg",
    highlights: [
      {
        title: "Faces of hope",
        description: "Portraits and testimonies from families across Yemen.",
      },
      {
        title: "Journeys of change",
        description:
          "Real stories showing small steps that made big differences.",
      },
      {
        title: "Media-ready",
        description: "High-quality photos and videos cleared for press use.",
      },
    ],
  },
  heroAlternate: {
    preheading: "Power in partnership",
    heading: "Together, we restore dignity",
    description:
      "Your partnership doesn’t just fund a project — it gives families in Yemen peace of mind, protection, and education. Be part of building a different future.",
    primaryCta: "Become a Partner",
    primaryCtaHref: "#partners",
    trustNote: "We respond to partnership requests within 2 business days.",
    backgroundImage: "/pcf-partners.jpg",
    backgroundAlt: "Volunteers delivering aid",
    highlights: [
      {
        title: "Tailored collaboration",
        description: "Programs and campaigns designed with your team.",
      },
      {
        title: "On-the-ground updates",
        description: "Weekly photo and video reports straight from the field.",
      },
      {
        title: "Full transparency",
        description: "Dashboards showing spending and impact in real time.",
      },
    ],
  },
  nav: {
    links: [
      { label: "The Need", href: "#problem" },
      { label: "The Guide", href: "#guide" },
      { label: "Our Plan", href: "#plan" },
      { label: "Stories", href: "#stories" },
      { label: "Impact", href: "#impact" },
      { label: "Partners", href: "#partners" },
    ],
    donate: "Donate",
    guide: "The Guide",
    homeGroupLabel: "Choose homepage focus",
    homeSections: [
      { id: "relief", label: "Relief" },
      { id: "community", label: "Community" },
      { id: "media", label: "Field Updates" },
      { id: "immersive", label: "Immersive Lab" },
      { id: "humanity", label: "Human Stories" },
    ],
  },
  problem: {
    heading: "When crisis shatters lives, children pay the highest price",
    description:
      "In Yemen, families face broken schools, collapsed health systems, and unsafe environments. PCF Yemen tackles the barriers that steal dignity and threaten entire futures.",
    cards: [
      {
        title: "Education",
        description:
          "We restore learning through safe classrooms, accelerated catch-up programs, and psychosocial support for children who lost years of schooling.",
        image: "/images/problem/education.svg",
        imageAlt: "Icon symbolising inclusive education support",
      },
      {
        title: "Health",
        description:
          "Mobile clinics, maternal care, and mental health services reach communities cut off from essential care.",
        image: "/images/problem/health.svg",
        imageAlt: "Icon of compassionate health services",
      },
      {
        title: "Protection",
        description:
          "Women and youth receive legal aid, safe livelihoods, and tailored protection services to rebuild their sense of safety.",
        image: "/images/problem/protection.svg",
        imageAlt: "Shield icon representing community protection",
      },
    ],
  },
  plan: {
    heading: "A clear path from relief to sustainability",
    description:
      "Our three-step approach creates immediate safety, builds resilience, and invests in lasting community systems.",
    steps: [
      {
        title: "Relief",
        description:
          "Rapid response teams stabilise families with food, cash assistance, and safe shelter.",
      },
      {
        title: "Empowerment",
        description:
          "Skills training, education, and health access restore independence and dignity.",
      },
      {
        title: "Sustainability",
        description:
          "Community-led projects strengthen local systems and create opportunity.",
      },
    ],
  },
  guide: {
    heading: "Walking with communities toward healing and dignity",
    empathy:
      "We understand the toll of conflict: families losing stability, children cut off from education, and mothers searching for safe care.",
    authority:
      "Since our founding in 2019, we have supported conflict-affected communities through mental health, protection, and education services, always with neutrality, transparency, and trusted partnerships.",
    stats: [
      "2019 – Licensed by the Ministry of Social Affairs and Labour",
      "Thousands reached with psychosocial and protection services",
      "Partnerships with trusted local and international organizations",
    ],
    about: {
      title: "Who we are",
      description:
        "A Yemeni non-governmental, non-profit organisation founded in response to rising humanitarian and relief needs. At our core: non-discrimination and safeguarding human dignity.",
      highlight: "Learn more",
    },
    vision:
      "A future where vulnerable people in Yemen can achieve their well-being and contribute to a better life for all.",
    mission:
      "Empowering vulnerable people by facilitating access to health, protection, and education services.",
    values: [
      "Humanity",
      "Neutrality",
      "Transparency",
      "Responsibility",
      "Efficiency",
      "Independence",
      "Partnership & teamwork",
    ],
    quote: {
      text: "“Through PCF’s psychosocial sessions, I found a safe space that restored my confidence and hope.”",
      attribution: "Program beneficiary",
    },
  },
  success: {
    heading: "Stories of resilience",
    description:
      "Every donation fuels a real transformation. Meet the people behind the numbers and hear how hope returned to their homes.",
    stories: [
      {
        name: "Amina",
        role: "Mother",
        quote:
          "PCF connected me with counselling and cash support so I could keep my children in school and rebuild our routine.",
        image: "/images/stories/amina.jpg",
      },
      {
        name: "Omar",
        role: "Youth leader",
        quote:
          "Vocational training helped me open a repair shop and hire friends who were also displaced.",
        image: "/images/stories/omar.jpg",
      },
      {
        name: "Lina",
        role: "Teacher",
        quote:
          "With new learning kits and psychosocial support, my students began smiling in class again.",
        image: "/images/stories/lina.jpg",
      },
    ],
  },
  impact: {
    heading: "What have we achieved in the past 6 years?",
    description:
      "Our teams track measurable progress across protection, health, and livelihoods programmes.",
    stats: [
      { label: "Families supported", value: 8500 },
      { label: "Medical consultations", value: 220000 },
      { label: "Local partners", value: 60 },
      { label: "Projects Completed", value: 124 },
    ],
  },
  videos: {
    heading: "Videos",
    items: [
      { id: "01", title: "Education", image: "/images/problem/education-bg.jpg", link: "https://www.youtube.com/watch?v=jfKfPfyJRdk" },
      { id: "02", title: "Education", image: "/yemen-young-girls-hero.jpg", link: "https://www.youtube.com/watch?v=jfKfPfyJRdk" },
      { id: "03", title: "Education", image: "/pcf-human-stories.jpg", link: "https://www.youtube.com/watch?v=jfKfPfyJRdk" },
    ]
  },
  successBanner: {
    heading: "This is what success looks like",
    subtitle: "Before there was fear and interruption... after the intervention there is safe education, close care, and real empowerment.",
    image: "/PCF21-08-2025-543585.jpg"
  },
  partners: {
    heading: "Partners we work with",
    description:
      "Trusted agencies and community organisations stand with us across Yemen.",
    partners: [
      { name: "UNFPA", logo: "/logos/unfpa.svg" },
      { name: "GIZ", logo: "/logos/giz.svg" },
      { name: "UNICEF", logo: "/logos/unicef.svg" },
      { name: "WFP", logo: "/logos/wfp.svg" },
      { name: "IRC", logo: "/logos/irc.svg" },
      { name: "CARE", logo: "/logos/care.svg" },
    ],
  },
  cta: {
    heading: "Stand with families in crisis",
    description:
      "Your monthly gift provides counselling, medical care, and livelihoods that last long after the emergency.",
    action: "Donate today",
  },
  footer: {
    tagline:
      "Bringing psychosocial care and sustainable services to families affected by conflict across Yemen.",
    contact: {
      title: "Contact",
      phone: "1444992",
      email: "info@pcfyemen.org",
      address: "Office 5, Sana'a, Yemen",
    },
    followUs: "Follow us",
    rights: "© 2026 PCF. All rights reserved.",
    links: [
      {
        title: "About PCF",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Partners", href: "/partners" },
          { label: "Jobs", href: "/jobs" },
          { label: "Contact Us", href: "/contact" },
        ],
      },
      {
        title: "Our Impact",
        links: [
          { label: "Projects", href: "/projects" },
          { label: "Success Stories", href: "/success-stories" },
          { label: "Gallery", href: "/gallery" },
          { label: "Videos", href: "/videos" },
          { label: "Documents", href: "/documents" },
        ],
      },
    ],
  },
};

const arContent: SiteContent = {
  languageName: "العربية",
  hero: {
    preheading: "بكرامة وإنسانية",
    heading: "نعيد الحياة إلى من جرحتهم الحرب",
    description:
      "في اليمن، لا تقتصر الجراح على البيوت المهدمة؛ بل على النفوس المرهقة أيضاً. تقف المؤسسة اليمنية للرعاية النفسية والتنموية (PCF) بجانب الأسر لتمنحهم الدعم النفسي، حماية أطفالهم، وتعليم يفتح أبواب المستقبل.",
    primaryCta: "تبرع الآن",
    primaryCtaHref: "/contact",
    secondaryCta: "اكتشف برامجنا",
    secondaryCtaHref: "#programs",
    trustNote: "منظمة نسائية مرخصة • شفافية وتقارير دورية",
  },
  heroMedia: {
    preheading: "من قلب الواقع",
    heading: "شاهد الأمل وهو يولد من جديد",
    description:
      "تحديثات أسبوعية من مراكزنا النفسية، قصص حقيقية من الأطفال والنساء، وتقارير مصورة تُظهر أين يذهب كل دعم تقدمه.",
    primaryCta: "شاهد المستجدات",
    primaryCtaHref: "#media-brief",
    secondaryCta: "تحميل الملف الإعلامي",
    secondaryCtaHref: "https://pcfyemen.org/media-kit",
    trustNote: "كل المواد موثقة خلال آخر 30 يوماً.",
    videoUrl: "https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4",
    videoPoster: "/PCF21-08-2025-543585.jpg",
    features: [
      {
        title: "قصص في دقيقة",
        description: "ملخصات قصيرة جاهزة للمشاركة مع داعمين أو شركاء.",
      },
      {
        title: "مترجمة للغتين",
        description: "إمكانية التبديل بين العربية والإنجليزية فوراً.",
      },
      {
        title: "صور قابلة للتنزيل",
        description: "صور ميدانية بدقة عالية للاستخدام الإعلامي.",
      },
    ],
  },
  heroImmersive: {
    preheading: "أثر واضح",
    heading: "تابع مساهمتك لحظة بلحظة",
    description:
      "من جلسة دعم نفسي لطفلة صغيرة، إلى فصل دراسي جديد، يمكنك متابعة كيف يتحول تبرعك إلى حياة أفضل عبر لوحات بيانات تفاعلية.",
    primaryCta: "استعرض لوحة الأثر",
    primaryCtaHref: "#impact",
    secondaryCta: "اطلب عرضاً مباشراً",
    secondaryCtaHref: "https://pcfyemen.org/demo",
    trustNote: "أفضل تجربة على المتصفحات الحديثة.",
    backgroundVideo:
      "https://storage.googleapis.com/coverr-main/mp4/FootVolcano.mp4",
    backgroundPoster: "/PCF21-08-2025-543585.jpg",
    keyMoments: [
      {
        title: "خريطة الأمل",
        description: "تعرف على المناطق التي نعمل فيها الآن.",
      },
      {
        title: "أرقام حيّة",
        description: "جلسات، أطفال محميون، وطلاب جدد — كل شيء لحظة بلحظة.",
      },
      {
        title: "جاهزة للمشاركة",
        description: "لقطات وتقارير يمكنك مشاركتها فوراً مع داعميك.",
      },
    ],
  },
  heroHuman: {
    preheading: "قصص ناس حقيقيين",
    heading: "وجوه تصنع التغيير",
    description:
      "وراء كل رقم حكاية: أم استعادت ابتسامتها، طفل وجد الأمان، ومجتمع يستعيد أنفاسه. هذه هي اليمن التي نبنيها معاً.",
    primaryCta: "اقرأ القصص",
    primaryCtaHref: "#stories",
    secondaryCta: "تحميل ملف الإعلام",
    secondaryCtaHref: "https://pcfyemen.org/press-pack",
    trustNote: "جميع القصص موثقة بموافقة أصحابها.",
    backgroundImage: "/pcf-human-stories.jpg",
    spotlightImage: "/pcf-human-stories.jpg",
    highlights: [
      {
        title: "وجوه من الأمل",
        description: "صور وشهادات مباشرة من العائلات المستفيدة.",
      },
      {
        title: "رحلات تعافٍ",
        description: "قصص حقيقية تكشف خطوات صغيرة صنعت فارقاً كبيراً.",
      },
      {
        title: "مواد إعلامية",
        description: "صور وفيديوهات بجودة عالية متاحة للاستخدام.",
      },
    ],
  },
  heroAlternate: {
    preheading: "شراكات مؤثرة",
    heading: "معاً نعيد الكرامة",
    description:
      "شراكتك لا تموّل مشروعاً فقط؛ بل تمنح آلاف الأسر سلاماً نفسياً، حماية، وتعليماً. كن شريكاً في صنع مستقبل مختلف.",
    primaryCta: "انضم كشريك",
    primaryCtaHref: "#partners",
    trustNote: "نرد على جميع طلبات الشراكة خلال يومي عمل.",
    backgroundImage: "/PCF21-08-2025-543585.jpg",
    backgroundAlt: "متطوعون يقدمون الدعم",
    highlights: [
      {
        title: "شراكات مصممة",
        description: "نصمم البرامج والحملات بما يناسب أهدافكم.",
      },
      {
        title: "تحديثات مباشرة",
        description: "تقارير وصور أسبوعية من الميدان.",
      },
      {
        title: "شفافية كاملة",
        description: "لوحات بيانات توضح أين يُصرف كل ريال.",
      },
    ],
  },

  nav: {
    links: [
      { label: "الاحتياج", href: "#problem" },
      { label: "الدليل", href: "#guide" },
      { label: "خطتنا", href: "#plan" },
      { label: "القصص", href: "#stories" },
      { label: "الأثر", href: "#impact" },
      { label: "الشركاء", href: "#partners" },
    ],
    donate: "تبرع",
    guide: "الدليل",
    homeGroupLabel: "اختر عرض الصفحة",
    homeSections: [
      { id: "relief", label: "استجابة" },
      { id: "community", label: "مجتمع" },
      { id: "media", label: "تحديثات" },
      { id: "immersive", label: "تفاعلي" },
      { id: "humanity", label: "قصص" },
    ],
  },
  problem: {
    heading: "عندما تهز الأزمات الحياة، يكون الأطفال أول الضحايا",
    description:
      "في اليمن، تواجه الأسر مدارس مهدمة، نظام صحي منهار، وبيئات غير آمنة. تعمل PCF اليمن على سد الفجوات التي تسلب الكرامة وتهدد مستقبل الأجيال.",
    cards: [
      {
        title: "التعليم",
        description:
          "نُعيد فرص التعلم عبر فصول آمنة، برامج مسرعة، ودعم نفسي للأطفال الذين فقدوا سنوات من الدراسة.",
        image: "/images/problem/education.svg",
        imageAlt: "أيقونة تعبّر عن دعم التعليم",
      },
      {
        title: "الصحة",
        description:
          "نوفر عيادات متنقلة، رعاية للأمهات، وخدمات صحة نفسية تصل إلى المجتمعات المعزولة.",
        image: "/images/problem/health.svg",
        imageAlt: "أيقونة تعبّر عن خدمات صحية رحيمة",
      },
      {
        title: "الحماية",
        description:
          "نحمي النساء والشباب عبر الإرشاد القانوني، سبل عيش آمنة، وخدمات حماية متخصصة.",
        image: "/images/problem/protection.svg",
        imageAlt: "أيقونة درع للحماية المجتمعية",
      },
    ],
  },
  plan: {
    heading: "خارطة طريق واضحة من الإغاثة إلى التعافي",
    description:
      "نبدأ بالاستجابة الطارئة، نعيد بناء القدرة، ثم نستثمر في حلول تقودها المجتمعات.",
    steps: [
      {
        title: "الاستجابة",
        description: "توزيع الطعام، الدعم النقدي، وتأمين المأوى الآمن.",
      },
      {
        title: "التمكين",
        description: "تدريب مهني، دعم تعليمي، ورعاية صحية مستمرة.",
      },
      {
        title: "الاستدامة",
        description: "مشاريع صغيرة يقودها المجتمع، وشبكات حماية طويلة الأمد.",
      },
    ],
  },
  guide: {
    heading: "نرافق المجتمعات في رحلة التعافي والكرامة",
    empathy:
      "ندرك حجم الألم الذي خلفته النزاعات: أسر فقدت استقرارها، أطفال انقطع تعليمهم، وأمهات يبحثن عن رعاية آمنة.",
    authority:
      "منذ تأسيسنا عام 2019، عملنا مع المجتمعات المتضررة لبناء قدراتها، وتقديم خدمات الصحة النفسية، الحماية، والتعليم، بشراكات موثوقة ومع التزام كامل بالحياد والشفافية.",
    stats: [
      "2019 – التأسيس والترخيص من وزارة الشؤون الاجتماعية والعمل",
      "آلاف المستفيدين من خدمات الدعم النفسي والحماية",
      "شراكات مع منظمات محلية ودولية موثوقة",
    ],
    about: {
      title: "من نحن",
      description:
        "مؤسسة يمنية غير حكومية وغير ربحية، تأسست استجابة للاحتياجات الإنسانية والإغاثية المتزايدة. نضع صون كرامة الإنسان وعدم التمييز في قلب عملنا.",
      highlight: "اطلع أكثر",
    },
    vision:
      "مستقبل يتمكن فيه الأفراد المستضعفون في اليمن من تحقيق رفاههم، بما يسهم في حياة أفضل للجميع.",
    mission:
      "تمكين الأفراد المستضعفين من تعزيز رفاههم عبر تسهيل الوصول إلى خدمات الصحة والحماية والتعليم.",
    values: [
      "الإنسانية",
      "الحياد",
      "الشفافية",
      "المسؤولية",
      "الكفاءة",
      "الاستقلال",
      "الشراكة والعمل الجماعي",
    ],
    quote: {
      text: "“وجدت في جلسات الدعم النفسي ملاذًا آمنًا أعاد لي الثقة والأمل في الحياة.”",
      attribution: "مستفيدة من برامج المؤسسة",
    },
  },
  success: {
    heading: "قصص صمود",
    description:
      "كل مساهمة تعيد الأمل لعائلة جديدة. تعرف إلى الأشخاص الذين تغيرت حياتهم.",
    stories: [
      {
        name: "أمينة",
        role: "أم",
        quote:
          "الرعاية النفسية والدعم النقدي ساعداني على إعادة الاستقرار لأطفالي.",
        image: "/images/stories/amina.jpg",
      },
      {
        name: "عمر",
        role: "قائد شاب",
        quote: "فتح مشروع صغير بعد التدريب المهني وفر دخلاً لي ولأصدقائي.",
        image: "/images/stories/omar.jpg",
      },
      {
        name: "لينا",
        role: "معلمة",
        quote: "الأدوات التعليمية والدعم النفسي جعلت طلابي يعودون للابتسام.",
        image: "/images/stories/lina.jpg",
      },
    ],
  },
  impact: {
    heading: "ماذا فعلنا في السنوات الست الماضية؟",
    description: "نرصد المؤشرات الأساسية في مجالات الحماية والصحة وسبل العيش.",
    stats: [
      { label: "أسر تلقت خدمات", value: 8500 },
      { label: "استشارات طبية", value: 220000 },
      { label: "شركاء محليون", value: 60 },
      { label: "مشاريع منجزة", value: 124 },
    ],
  },
  videos: {
    heading: "فيديوهات",
    items: [
      { id: "01", title: "التعليم", image: "/PCF21-08-2025-543585.jpg", link: "https://youtu.be/jfKfPfyJRdk" },
      { id: "02", title: "التعليم", image: "/yemen-young-girls-hero.jpg", link: "https://youtu.be/jfKfPfyJRdk" },
      { id: "03", title: "التعليم", image: "/pcf-human-stories.jpg", link: "https://youtu.be/jfKfPfyJRdk" },
    ]
  },
  successBanner: {
    heading: "هكذا يبدو النجاح",
    subtitle: "قبل كان خوف وانقطاع... بعد التدخل صار تعليم آمن، رعاية قريبة، وتمكين حقيقي.",
    image: "/PCF21-08-2025-543585.jpg"
  },
  partners: {
    heading: "شركاؤنا",
    description: "منظمات دولية ومحلية تعمل معنا لضمان وصول المساعدة.",
    partners: [
      { name: "UNFPA", logo: "/logos/unfpa.svg" },
      { name: "GIZ", logo: "/logos/giz.svg" },
      { name: "UNICEF", logo: "/logos/unicef.svg" },
      { name: "WFP", logo: "/logos/wfp.svg" },
      { name: "IRC", logo: "/logos/irc.svg" },
      { name: "CARE", logo: "/logos/care.svg" },
    ],
  },
  cta: {
    heading: "ادعم العائلات الآن",
    description:
      "تساهم تبرعاتك في توفير الاستشارات، والرعاية الصحية، وفرص الدخل المستدامة.",
    action: "تبرع اليوم",
  },
  footer: {
    tagline:
      "نقدم الرعاية النفسية والخدمات المستدامة للأسر المتأثرة بالنزاع في اليمن.",
    contact: {
      title: "تواصل معنا",
      phone: "1444992",
      email: "info@pcfyemen.org",
      address: "اليمن - صنعاء - مكتب 5",
    },
    followUs: "تابعنا",
    rights: "© 2026 جميع الحقوق محفوظة لمؤسسة الرعاية النفسية التنموية.",
    links: [
      {
        title: "عن المؤسسة",
        links: [
          { label: "من نحن", href: "/about" },
          { label: "شركاؤنا", href: "/partners" },
          { label: "الوظائف", href: "/jobs" },
          { label: "تواصل معنا", href: "/contact" },
        ],
      },
      {
        title: "تأثيرنا",
        links: [
          { label: "مشاريعنا", href: "/projects" },
          { label: "قصص النجاح", href: "/success-stories" },
          { label: "معرض الصور", href: "/gallery" },
          { label: "الفيديوهات", href: "/videos" },
          { label: "الوثائق", href: "/documents" },
        ],
      },
    ],
  },
};

export const content: Record<Locale, SiteContent> = {
  en: enContent,
  ar: arContent,
};
