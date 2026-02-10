import { StaticPageRenderer } from "../../../src/components/static-pages/StaticPageRenderer";
import type {
  StaticLocale,
  StaticPageContent,
} from "../../../src/components/static-pages/StaticPageRenderer";

type PageProps = {
  params: { locale: string };
};

function getDemoContent(locale: StaticLocale): StaticPageContent {
  if (locale === "ar") {
    return {
      title: "عمليات الاستجابة وبناء المرونة المجتمعية",
      subtitle: "ملخص تنفيذي للشركاء والمانحين وقادة المجتمع.",
      cover: {
        src: "/yemen-young-girls-hero-rtl.jpg",
        alt: "فتيات في اليمن يتلقين الدعم المجتمعي",
      },
      sections: [
        {
          type: "richtext",
          heading: "ملخص تنفيذي",
          bodyHtml:
            "<p>نقدم دعماً سريعاً وآمناً للأسر المتضررة مع متابعة دقيقة للاحتياجات طويلة الأمد.</p><p>تجمع برامجنا بين الصحة والحماية والتعليم لبناء تعافٍ مستدام.</p>",
        },
        {
          type: "highlights",
          heading: "أبرز البرامج",
          items: [
            {
              title: "استجابة سريعة",
              desc: "فرق ميدانية تعمل خلال 72 ساعة لدعم الأسر.",
              icon: "compass",
            },
            {
              title: "حماية مجتمعية",
              desc: "مسارات إحالة ودعم نفسي اجتماعي آمن.",
              icon: "shield",
            },
            {
              title: "تعليم مرن",
              desc: "مساحات تعلم آمنة وإمدادات مدرسية.",
              icon: "book",
            },
          ],
        },
        {
          type: "bullets",
          heading: "ما الذي نقدمه",
          items: [
            "جلسات دعم نفسي للأسر",
            "عيادات متنقلة ومتابعة صحية",
            "حماية للنساء والشباب",
            "تأهيل سبل العيش",
          ],
        },
        {
          type: "gallery",
          heading: "من الميدان",
          images: [
            { src: "/images/stories/amina.jpg", alt: "قصة أمينة" },
            { src: "/images/stories/omar.jpg", alt: "قصة عمر" },
            { src: "/images/stories/lina.jpg", alt: "قصة لينا" },
          ],
        },
        {
          type: "richtext",
          heading: "الحماية والامتثال",
          bodyHtml:
            "<p>نلتزم بمعايير الحماية ومنع الاستغلال وسرية البيانات، مع تدريب مستمر للفرق.</p>",
        },
        {
          type: "cta",
          heading: "كن شريكاً في الأثر",
          desc: "تواصل معنا لبناء شراكات تُحدث فرقاً ملموساً.",
          button: { label: "ابدأ الشراكة", href: "/partners" },
        },
      ],
    };
  }

  return {
    title: "Field Operations & Community Resilience",
    subtitle: "A premium brief for partners, donors, and community leaders.",
    cover: {
      src: "/yemen-young-girls-hero.jpg",
      alt: "Community support in Yemen",
    },
    sections: [
      {
        type: "richtext",
        heading: "Executive Summary",
        bodyHtml:
          "<p>We deliver rapid, safe relief to displaced families while tracking long-term recovery needs.</p><p>Our programs blend health, protection, and education to build sustainable resilience.</p>",
      },
      {
        type: "highlights",
        heading: "Program Highlights",
        items: [
          {
            title: "Rapid Response",
            desc: "Field teams mobilize within 72 hours of need.",
            icon: "compass",
          },
          {
            title: "Community Protection",
            desc: "Safe referral pathways and psychosocial support.",
            icon: "shield",
          },
          {
            title: "Flexible Learning",
            desc: "Safe classrooms and accelerated learning kits.",
            icon: "book",
          },
        ],
      },
      {
        type: "bullets",
        heading: "What We Deliver",
        items: [
          "Trauma-informed support sessions",
          "Mobile clinics and health follow-up",
          "Protection for women and youth",
          "Livelihood recovery pathways",
        ],
      },
      {
        type: "gallery",
        heading: "In the Field",
        images: [
          { src: "/images/stories/amina.jpg", alt: "Amina story" },
          { src: "/images/stories/omar.jpg", alt: "Omar story" },
          { src: "/images/stories/lina.jpg", alt: "Lina story" },
        ],
      },
      {
        type: "richtext",
        heading: "Safeguarding & Compliance",
        bodyHtml:
          "<p>We uphold strict safeguarding standards, data privacy, and ongoing training for all field teams.</p>",
      },
      {
        type: "cta",
        heading: "Partner with PCF",
        desc: "Let's design a collaboration that delivers measurable impact.",
        button: { label: "Start a partnership", href: "/partners" },
      },
    ],
  };
}

export default function StaticDemoPage({ params }: PageProps) {
  const locale = params.locale === "ar" ? "ar" : "en";
  const dir = locale === "ar" ? "rtl" : "ltr";
  const content = getDemoContent(locale);

  return (
    <main className="space-y-24">
      <StaticPageRenderer
        template="A"
        content={content}
        dir={dir}
        locale={locale}
      />
      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px bg-border/60" />
      </div>
      <StaticPageRenderer
        template="B"
        content={content}
        dir={dir}
        locale={locale}
      />
      <div className="mx-auto max-w-6xl px-6">
        <div className="h-px bg-border/60" />
      </div>
      <StaticPageRenderer
        template="C"
        content={content}
        dir={dir}
        locale={locale}
      />
    </main>
  );
}
