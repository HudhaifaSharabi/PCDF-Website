import type { Locale } from "./content";
import type { StaticPageContent } from "../src/components/static-pages/types";

export const aboutPageContent: Record<Locale, StaticPageContent> = {
  en: {
    title: "About Us",
    subtitle:
      "A Yemeni nonprofit advancing mental health, protection, and education so communities can recover with dignity.",
    cover: {
      src: "/PCF21-08-2025-543585.jpg",
      alt: "Community support team with families in Yemen",
    },
    identity: {
      about:
        "A Yemeni nonprofit founded in 2019 to respond to rising humanitarian needs while safeguarding dignity.",
      vision: "Safe, resilient communities in Yemen where people can thrive.",
      mission:
        "Enable vulnerable people to access mental health, protection, and education services through field programs and trusted partnerships.",
      values: [
        "Humanity",
        "Neutrality",
        "Transparency",
        "Responsibility",
        "Efficiency",
        "Independence",
        "Partnership & teamwork",
      ],
      goals: [
        "Expand access to mental health, protection, and education in high-need areas.",
        "Strengthen community resilience through sustainable development projects.",
        "Build effective partnerships for long-term impact.",
        "Advance monitoring, learning, and accountability to improve quality.",
      ],
    },
    showProfileCard: false,
    sections: [
      {
        type: "richtext",
        heading: "Our story",
        bodyHtml:
          "<p>PCF (Psychological Care & Development Foundation) is a Yemeni humanitarian nonprofit established in 2019 to support communities affected by conflict.</p><p>We deliver mental health and psychosocial support, protection, education, and livelihoods through local teams and trusted partners, with a focus on dignity, safety, and measurable impact.</p>",
      },
      {
        type: "highlights",
        heading: "How we work",
        items: [
          {
            title: "Rapid field response",
            desc: "Flexible teams mobilize quickly where needs are greatest.",
            icon: "compass",
          },
          {
            title: "Community protection",
            desc: "Safe referrals and tailored support for vulnerable groups.",
            icon: "shield",
          },
          {
            title: "Care-first approach",
            desc: "We prioritize dignity, trust, and psychosocial wellbeing.",
            icon: "heart",
          },
          {
            title: "Learning & empowerment",
            desc: "Safe learning spaces and skills that restore opportunity.",
            icon: "book",
          },
          {
            title: "Trusted partnerships",
            desc: "We collaborate with local and international organizations.",
            icon: "globe",
          },
        ],
      },
      {
        type: "bullets",
        heading: "Strategic goals",
        items: [
          "Expand services in underserved governorates.",
          "Invest in community-led recovery initiatives.",
          "Strengthen safeguarding and quality assurance systems.",
          "Document impact transparently for partners and donors.",
        ],
      },
      {
        type: "gallery",
        heading: "Moments from our work",
        images: [
          { src: "/images/stories/amina.jpg", alt: "Amina story" },
          { src: "/images/stories/omar.jpg", alt: "Omar story" },
          { src: "/images/stories/lina.jpg", alt: "Lina story" },
        ],
      },
      {
        type: "richtext",
        heading: "Governance & transparency",
        bodyHtml:
          "<p>We uphold safeguarding standards, data protection, and continuous training for staff. Regular reporting and community feedback loops help us stay accountable.</p>",
      },
      {
        type: "cta",
        heading: "Let’s work together",
        desc: "Reach out to explore partnerships or learn more about our programs.",
        button: { label: "Contact us", href: "mailto:info@pcfyemen.org" },
      },
    ],
  },
  ar: {
    title: "من نحن",
    subtitle:
      "مؤسسة يمنية غير ربحية تعمل على دعم الصحة النفسية والحماية والتعليم لبناء مجتمعات أكثر قدرة على الصمود.",
    cover: {
      src: "/PCF21-08-2025-543585.jpg",
      alt: "فريق ميداني يقدم الدعم للمجتمع",
    },
    identity: {
      about:
        "مؤسسة يمنية غير ربحية تأسست عام 2019 للاستجابة للاحتياجات الإنسانية مع التزام كامل بالكرامة والحياد.",
      vision:
        "مجتمعات يمنية آمنة وقادرة على التعافي حيث يحظى الجميع بفرص متساوية للحياة الكريمة.",
      mission:
        "تمكين الفئات المستضعفة من الوصول إلى خدمات الصحة النفسية والحماية والتعليم عبر برامج ميدانية وشراكات موثوقة.",
      values: [
        "الإنسانية",
        "الحياد",
        "الشفافية",
        "المسؤولية",
        "الكفاءة",
        "الاستقلال",
        "الشراكة والعمل الجماعي",
      ],
      goals: [
        "توسيع الوصول إلى خدمات الصحة النفسية والحماية والتعليم في المناطق الأكثر احتياجاً.",
        "تعزيز قدرة المجتمعات على الصمود عبر مشاريع تنموية مستدامة.",
        "بناء شراكات فاعلة مع الجهات المحلية والدولية لضمان أثر طويل الأمد.",
        "تطوير أنظمة المتابعة والتعلم لضمان الجودة والشفافية.",
      ],
    },
    showProfileCard: false,
    sections: [
      {
        type: "richtext",
        heading: "نبذة عن المؤسسة",
        bodyHtml:
          "<p>المؤسسة اليمنية للرعاية النفسية والتنموية (PCF) منظمة إنسانية غير ربحية تأسست عام 2019 لدعم المجتمعات المتضررة من النزاع.</p><p>نقدم خدمات الصحة النفسية والدعم النفسي الاجتماعي، والحماية، والتعليم، وسبل العيش عبر فرق ميدانية وشراكات موثوقة، مع التركيز على الكرامة والأمان والأثر القابل للقياس.</p>",
      },
      {
        type: "highlights",
        heading: "كيف نعمل",
        items: [
          {
            title: "استجابة ميدانية سريعة",
            desc: "فرق مرنة تتحرك بسرعة حيث تكون الحاجة أكبر.",
            icon: "compass",
          },
          {
            title: "حماية مجتمعية",
            desc: "مسارات إحالة آمنة ودعم متخصص للفئات الأكثر عرضة.",
            icon: "shield",
          },
          {
            title: "رعاية وإنسانية",
            desc: "نهج يضع الإنسان والكرامة في قلب كل تدخل.",
            icon: "heart",
          },
          {
            title: "تعليم وتمكين",
            desc: "مساحات تعلم آمنة ومهارات تعيد فرص الحياة.",
            icon: "book",
          },
          {
            title: "شراكات واسعة",
            desc: "نتعاون مع جهات محلية ودولية لضمان الاستدامة.",
            icon: "globe",
          },
        ],
      },
      {
        type: "bullets",
        heading: "أهدافنا الاستراتيجية",
        items: [
          "توسيع الخدمات في المحافظات الأقل وصولاً.",
          "الاستثمار في مبادرات التعافي التي تقودها المجتمعات.",
          "تعزيز أنظمة الحوكمة والحماية وضمان الجودة.",
          "تقديم تقارير شفافة عن الأثر للشركاء والداعمين.",
        ],
      },
      {
        type: "gallery",
        heading: "لحظات من عملنا",
        images: [
          { src: "/images/stories/amina.jpg", alt: "قصة أمينة" },
          { src: "/images/stories/omar.jpg", alt: "قصة عمر" },
          { src: "/images/stories/lina.jpg", alt: "قصة لينا" },
        ],
      },
      {
        type: "richtext",
        heading: "الحوكمة والشفافية",
        bodyHtml:
          "<p>نلتزم بمعايير الحماية والخصوصية وتدريب الكوادر بشكل مستمر، مع آليات متابعة وتقييم منتظمة لضمان الجودة والشفافية.</p>",
      },
      {
        type: "cta",
        heading: "لنبنِ الأثر معاً",
        desc: "تواصل معنا لاستكشاف فرص الشراكة أو معرفة المزيد عن برامجنا.",
        button: { label: "تواصل معنا", href: "mailto:info@pcfyemen.org" },
      },
    ],
  },
};
