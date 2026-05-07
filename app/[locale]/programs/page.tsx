import { ListPageTemplate } from "../../../components/list-page-template";
import { api } from "../../../lib/api-client";
import { isLocale } from "../../../lib/locale";
import { notFound } from "next/navigation";

export const metadata = {
  title: "Programs | PCF",
  description: "Our core programs",
};

export default async function ProgramsPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  
  const programs = await api.getPrograms();
  const covers = await api.getWebsiteCovers();
  const title = params.locale === 'ar' ? 'برامجنا' : 'Our Programs';
  const description = params.locale === 'ar' 
    ? 'برامجنا الاستراتيجية لتحقيق الأثر المستدام.' 
    : 'Our strategic programs for sustainable impact.';

  return (
    <ListPageTemplate 
      title={title} 
      description={description} 
      items={programs} 
      locale={params.locale} 
      imageSrc={covers.programs || "/placeholder.jpg"}
    />
  );
}
