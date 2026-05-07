import { ProjectsListClient } from "../../../components/projects/projects-list-client";
import { api } from "../../../lib/api-client";
import { isLocale } from "../../../lib/locale";
import { notFound } from "next/navigation";

export const metadata = {
  title: "Projects | PCF",
  description: "Our ongoing and completed projects",
};

export default async function ProjectsPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  
  const projects = await api.getProjects();
  const covers = await api.getWebsiteCovers();
  const title = params.locale === 'ar' ? 'المشاريع' : 'Projects';
  const description = params.locale === 'ar' 
    ? 'تعرف على مشاريعنا الحالية والمكتملة في مختلف المجالات.' 
    : 'Explore our ongoing and completed projects across various sectors.';

  return (
    <ProjectsListClient 
      title={title} 
      description={description} 
      projects={projects} 
      locale={params.locale} 
      imageSrc={covers.projects || "/placeholder.jpg"}
    />
  );
}
