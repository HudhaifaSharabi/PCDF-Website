import { api } from "../../../lib/api-client";
import { ListPageTemplate } from "../../../components/list-page-template";
import { isLocale } from "../../../lib/locale";
import { notFound } from "next/navigation";

export const metadata = {
  title: "News | PCF",
  description: "Latest updates and news from PCF",
};

export default async function NewsPage({ 
  params, 
  searchParams 
}: { 
  params: { locale: string };
  searchParams?: { project?: string };
}) {
  if (!isLocale(params.locale)) notFound();
  
  const news = await api.getNews(searchParams?.project);
  const covers = await api.getWebsiteCovers();

  const title = params.locale === 'ar' ? 'الأخبار' : 'News';
  const description = params.locale === 'ar' 
    ? 'تابع آخر أخبارنا وقصصنا من الميدان.' 
    : 'Follow our latest news and stories from the field.';

  return (
    <ListPageTemplate 
      title={title} 
      description={description} 
      items={news} 
      locale={params.locale} 
      imageSrc={covers.news || "/7-2.JPG"}
    />
  );
}
