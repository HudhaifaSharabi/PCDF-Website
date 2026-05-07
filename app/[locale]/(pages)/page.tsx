import { SliderHero } from "../../../components/slider-hero";
import { VideosSection } from "../../../components/videos-section";
import { SuccessBannerSection } from "../../../components/success-banner-section";
import { NewsSection } from "../../../components/news-section";
import AboutShowcaseSection from "../../../components/about-showcase-section";
import { ProgramsSection } from "../../../components/Programs-section";
import { ImpactStats } from "../../../components/impact-stats";
import { PartnersSection } from "../../../components/partners-section";
import { getHomepageData } from "../../../src/lib/server/get-homepage";
import { Suspense } from "react";
import { HomePageSkeleton } from "../../../components/homepage-skeleton";

export default function HomePage({
  params,
}: {
  params: { locale: "en" | "ar" };
}) {
  return (
    <Suspense fallback={<HomePageSkeleton />}>
      <HomePageContent locale={params.locale} />
    </Suspense>
  );
}

async function HomePageContent({ locale }: { locale: "en" | "ar" }) {
  const homepageData = await getHomepageData(locale);

  if (!homepageData) {
    return (
      <main className="space-y-0 overflow-x-hidden min-h-screen flex items-center justify-center">
        <p className="text-xl">Failed to load homepage data. Please try again later.</p>
      </main>
    );
  }

  return (
    <main className="space-y-0 overflow-x-hidden" data-locale={locale}>
      <SliderHero slides={homepageData.hero_slider} />
      <AboutShowcaseSection content={homepageData.about_section} locale={locale} />
      <ProgramsSection data={homepageData.programs_section} />

      <NewsSection data={homepageData.news_section} />
      <ImpactStats data={homepageData.impact_stats_section} />
      <VideosSection data={homepageData.videos_section} />
      <SuccessBannerSection data={homepageData.success_banner_section} />
      <PartnersSection data={homepageData.partners_section} /> 
    </main>
  );
}
