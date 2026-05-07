import type { Metadata } from "next";
import type { Locale } from "../../../data/content";
import SuccessStoriesClient from "./SuccessStoriesClient";
// import { getAllSuccessStories } from "../../../data/success-stories";
import { defaultLocale, isLocale } from "../../../lib/locale";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const title =
    locale === "ar" ? "قصص النجاح | PCF" : "Success Stories | PCF";
  const description =
    locale === "ar"
      ? "قصص نجاح من الميدان تُظهر أثر البرامج على الأفراد والمجتمعات."
      : "Field success stories showcasing the impact on people and communities.";

  return { title, description };
}

import { api } from "../../../lib/api-client";

// ... existing metadata ...

export default async function SuccessStoriesPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { project?: string };
}) {
  const locale = isLocale(params.locale) ? (params.locale as Locale) : defaultLocale;
  
  // Fetch from API with project filter
  // @ts-ignore
  const stories = await api.getSuccessStories({ project: searchParams.project });
  const covers = await api.getWebsiteCovers();

  const title = locale === "ar" ? "قصص النجاح" : "Success Stories";
  const description =
    locale === "ar"
      ? "قصص نجاح تُظهر الأثر على الأرض مع معلومات القطاع والمشروع والمحافظة."
      : "Impact stories with sector, project, and governorate details.";

  return (
    <main dir={locale === "ar" ? "rtl" : "ltr"} data-locale={locale}>
      <SuccessStoriesClient
        locale={locale}
        // @ts-ignore
        stories={stories}
        title={title}
        description={description}
        imageSrc={covers.success_stories || "/90.JPG"}
      />
    </main>
  );
}
