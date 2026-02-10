"use client";

import { ListPageTemplate } from "../list-page-template";
import { ProjectCard } from "./project-card"; // Import the specific Project Card
import { AnyItem } from "../../lib/types";

interface ProjectsListClientProps {
  title: string;
  description?: string;
  projects: AnyItem[];
  locale: "ar" | "en";
}

export function ProjectsListClient({
  title,
  description,
  projects,
  locale,
}: ProjectsListClientProps) {
  return (
    <ListPageTemplate
      title={title}
      description={description}
      items={projects}
      locale={locale}
      // Pass the ProjectCard as the custom component
      // @ts-ignore - Ignore view prop mismatch if any, ProjectCard doesn't use view but accepts extra props naturally in JS
      itemComponent={ProjectCard} 
    />
  );
}
