import { Hero } from "../../../components/hero";

import { getAboutContent } from "../../../src/lib/server/get-about";
import { ProblemSection } from "../../../components/problem-section";
import AboutShowcaseSection from "../../../components/about-showcase-section";
import { PlanSection } from "../../../components/plan-section";
import SuccessStories from "../../../components/success-stories";
import { ImpactStats } from "../../../components/impact-stats";
import { getPartnersContent } from "../../../src/lib/server/get-partners";
import { PartnersSection } from "../../../components/partners-section";

export default async function HomePage({
  params,
}: {
  params: { locale: "en" | "ar" };
}) {
  const { locale } = params;
  const aboutContent = await getAboutContent(locale);
  const partnersContent = await getPartnersContent(locale);

  return (
    <main className="space-y-0" data-locale={locale}>
      <Hero />
      <ProblemSection />
      <AboutShowcaseSection content={aboutContent} locale={locale} />
      <PlanSection />
      <SuccessStories />
      <ImpactStats />
      <PartnersSection content={partnersContent} />
    </main>
  );
}
