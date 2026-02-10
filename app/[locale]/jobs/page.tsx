import type { Metadata } from "next";
import type { Locale } from "../../../data/content";
import { getJobs } from "../../../src/lib/server/get-jobs";
import { defaultLocale, isLocale } from "../../../lib/locale";
import JobsClient from "./JobsClient";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const title = locale === "ar" ? "الوظائف | PCF" : "Jobs | PCF";
  const description =
    locale === "ar"
      ? "اطلع على الوظائف الشاغرة في PCF وقدّم الآن."
      : "Explore open roles at PCF and apply.";

  return { title, description };
}

export default async function JobsPage({ params }: { params: { locale: string } }) {
  const locale = isLocale(params.locale) ? (params.locale as Locale) : defaultLocale;
  const jobs = await getJobs();

  const title = locale === "ar" ? "الوظائف" : "Jobs";
  const description =
    locale === "ar"
      ? "فرص عمل ميدانية وإدارية ضمن فرقنا."
      : "Field and operational opportunities with our teams.";

  return (
    <main dir={locale === "ar" ? "rtl" : "ltr"} data-locale={locale}>
      <JobsClient
        locale={locale}
        jobs={jobs}
        title={title}
        description={description}
      />
    </main>
  );
}
