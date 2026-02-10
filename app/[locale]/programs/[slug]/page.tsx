import { api } from "../../../../lib/api-client";
import { ProgramDetailClient } from "../../../../components/programs/program-detail-client";
import { isLocale } from "../../../../lib/locale";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: { locale: string; slug: string } }) {
  const item = await api.getProgram(params.slug);
  if (!item || !isLocale(params.locale)) return {};

  // @ts-ignore
  const content = item.content[params.locale];
  return {
    title: `${content.title} | PCF`,
    description: content.description,
  };
}

export default async function ProgramDetailPage({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale)) notFound();
  
  const item = await api.getProgram(params.slug);
  
  if (!item) notFound();

  // The API returns projects inside the program object
  const relatedProjects = item.projects || [];

  return <ProgramDetailClient item={item} projects={relatedProjects} locale={params.locale} />;
}
