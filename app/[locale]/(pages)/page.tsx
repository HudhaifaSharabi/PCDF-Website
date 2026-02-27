import { SliderHero } from "../../../components/slider-hero";
import { VideosSection } from "../../../components/videos-section";
import { SuccessBannerSection } from "../../../components/success-banner-section";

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
    <main className="space-y-0 overflow-x-hidden" data-locale={locale}>
      <SliderHero />
      <AboutShowcaseSection content={aboutContent} locale={locale} />
      <ProblemSection />
      
      <PlanSection />
      <ImpactStats />
      <VideosSection />
      {/* Spacer between Videos and Success Banner */}
      <div className="h-16 md:h-24 bg-surface"></div>
      <SuccessBannerSection />
      <PartnersSection content={partnersContent} />
    </main>
  );
}
