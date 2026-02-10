import { api } from "../../../../lib/api-client";
import { DetailPageTemplate } from "../../../../components/detail-page-template";
import { isLocale } from "../../../../lib/locale";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: { locale: string; slug: string } }) {
  const item = await api.getNewsItem(params.slug);
  if (!item || !isLocale(params.locale)) return {};

  // @ts-ignore
  const content = item.content[params.locale];
  return {
    title: `${content.title} | PCF`,
    description: content.description,
  };
}

export default async function NewsDetailPage({ params }: { params: { locale: string; slug: string } }) {
  if (!isLocale(params.locale)) notFound();
  
  const item = await api.getNewsItem(params.slug);
  
  if (!item) notFound();

  return <DetailPageTemplate item={item} locale={params.locale} />;
}
