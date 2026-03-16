/**
 * JSON-LD Structured Data Component
 * Improves SEO + GEO (Generative Engine Optimization)
 * Makes content parseable by search engines and AI assistants
 */

export function OrganizationJsonLd({ locale }: { locale: "ar" | "en" }) {
  const isAr = locale === "ar";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      // Organization entity
      {
        "@type": "NGO",
        "@id": "https://pcfyemen.org/#organization",
        name: isAr
          ? "مؤسسة الرعاية النفسية التنموية"
          : "Psychosocial & Community Foundation (PCF)",
        alternateName: ["PCF", "PCF Yemen", "مؤسسة PCF"],
        description: isAr
          ? "منظمة إنسانية يمنية غير حكومية تقدم الإغاثة الطارئة والرعاية الصحية النفسية والتعليم وحماية الطفل وبرامج التمكين الاقتصادي للأسر النازحة واللاجئة."
          : "A Yemeni humanitarian NGO providing emergency relief, psychosocial healthcare, education, child protection, and economic empowerment programs for displaced and refugee families in Yemen.",
        url: "https://pcfyemen.org",
        logo: {
          "@type": "ImageObject",
          url: "https://pcfyemen.org/logo.svg",
          width: 200,
          height: 200,
        },
        image: "https://pcfyemen.org/og-image.jpg",
        foundingDate: "2014",
        areaServed: {
          "@type": "Country",
          name: "Yemen",
        },
        knowsAbout: [
          "Humanitarian Aid",
          "Child Protection",
          "Psychosocial Support",
          "Education",
          "Emergency Relief",
          "Yemen Crisis",
        ],
        sameAs: [
          "https://www.facebook.com/PCFYemen",
          "https://twitter.com/PCFYemen",
          "https://www.youtube.com/@PCFYemen",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "info@pcfyemen.org",
          availableLanguage: ["Arabic", "English"],
        },
      },

      // WebSite entity with SearchAction
      {
        "@type": "WebSite",
        "@id": "https://pcfyemen.org/#website",
        name: isAr ? "موقع مؤسسة PCF" : "PCF Yemen Website",
        url: "https://pcfyemen.org",
        publisher: { "@id": "https://pcfyemen.org/#organization" },
        inLanguage: [isAr ? "ar" : "en"],
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `https://pcfyemen.org/${locale}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
