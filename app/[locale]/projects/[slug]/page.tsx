import { api } from "../../../../lib/api-client";
import { ProjectDetailClient } from "../../../../components/projects/project-detail-client";
import { isLocale } from "../../../../lib/locale";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: { locale: string; slug: string } }) {
  const item = await api.getProject(params.slug);
  if (!item || !isLocale(params.locale)) return {};

  // @ts-ignore
  const content = item.content[params.locale];
  return {
    title: `${content.title} | PCF`,
    description: content.description,
  };
}

export default async function ProjectDetailPage({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale)) notFound();
  
  const item = await api.getProject(params.slug);
  
  if (!item) notFound();

  return <ProjectDetailClient item={item} locale={params.locale} />;
}
