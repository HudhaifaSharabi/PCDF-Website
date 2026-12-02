"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { incrementProgramView } from "../../app/actions";
import { motion } from "framer-motion";
import { ProgramItem, ProjectItem } from "../../lib/types";
import { Breadcrumbs } from "../ui/breadcrumbs";
import { withLocale } from "../../lib/locale";
import { Users, LayoutGrid, Eye, Download } from "lucide-react";
import { ProjectCard } from "../projects/project-card";
import { PageHero } from "../page-hero";


interface ProgramDetailClientProps {
  item: ProgramItem;
  projects: ProjectItem[];
  locale: "ar" | "en";
}

export function ProgramDetailClient({ item, projects, locale }: ProgramDetailClientProps) {
  // @ts-ignore
  const content = item.content[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";
  const isRtl = dir === "rtl";
  
  const hasIncrementedRef = useRef(false);
  
  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };
  
  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } }
  };

  // Mock Stats - in a real app these might come from the database
  const stats = [
    {
       label: locale === "ar" ? "المستفيدين" : "Beneficiaries",
       value: "17,925",
       icon: Users,
       color: "bg-blue-500" 
    },
    {
       label: locale === "ar" ? "عدد المشاريع" : "Projects Count",
       value: projects.length.toString(),
       icon: LayoutGrid,
       color: "bg-primary"
    }
  ];

  useEffect(() => {
    const storageKey = `viewed_program_${item.slug}`;
    const hasViewed = sessionStorage.getItem(storageKey);

    if (item.slug && !hasIncrementedRef.current && !hasViewed) {
        hasIncrementedRef.current = true;
        sessionStorage.setItem(storageKey, "true");
        void incrementProgramView(item.slug);
    }
  }, [item.slug]);

  return (
    <div className="bg-bg min-h-screen pb-20 font-sans">
      
      {/* HERO SECTION */}
      <PageHero
              title={content.title}
              breadcrumbHome={locale === "ar" ? "الرئيسية" : "Home"}
              locale={locale}
              imageSrc={item.image || "/placeholder.jpg"}
              breadcrumbs={[
                  { label: locale === "ar" ? "البرامج" : "Programs", href: withLocale(locale, "/programs") },
                  { label: content.title }
              ]}
            />
   

      <div className="container mx-auto px-4 max-w-7xl -mt-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Main Content */}
              <div className="lg:col-span-12">
                  
                  
                  {/* About Section - Full Width */}
                  <motion.section 
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true, margin: "-100px" }}
                     transition={{ duration: 0.6 }}
                     className="mb-16"
                  >
                      <div className="bg-surface border border-border/60 p-8 md:p-10 rounded-3xl shadow-sm">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-border/40 pb-4">
                              <h3 className="text-2xl font-bold text-primary">
                                  {locale === "ar" ? "عن البرنامج" : "About Program"}
                              </h3>
                              {/* @ts-ignore */}
                              {item.file && (
                                  <a 
                                      /* @ts-ignore */
                                      href={item.file} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-bold hover:bg-primary hover:text-white transition-all shadow-sm"
                                  >
                                      <Download size={18} />
                                      {locale === "ar" ? "تحميل ملف البرنامج" : "Download Program File"}
                                  </a>
                              )}
                          </div>
                          <div 
                            className={`prose prose-lg dark:prose-invert max-w-none 
                                prose-headings:font-bold prose-headings:text-text
                                prose-p:text-muted prose-p:leading-relaxed
                                prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                                prose-strong:text-text
                                prose-img:rounded-2xl prose-img:shadow-lg
                                ${locale === 'ar' ? 'text-right' : 'text-left'}
                            `}
                            dir={locale === 'ar' ? 'rtl' : 'ltr'}
                            dangerouslySetInnerHTML={{ __html: content.content }}
                          />
                      </div>
                  </motion.section>

                  {/* Projects Section */}
                  <section>
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center justify-between mb-8"
                      >
                          <div>
                              <h2 className="text-3xl font-bold text-primary mb-2">
                                  {locale === "ar" ? "المشاريع التابعة للبرنامج" : "Program Projects"}
                              </h2>
                              <p className="text-muted">
                                  {locale === "ar" 
                                    ? "استكشف أحدث المشاريع والمبادرات تحت هذا البرنامج" 
                                    : "Explore the latest projects and initiatives under this program"}
                              </p>
                          </div>
                      </motion.div>

                      {projects.length > 0 ? (
                          <motion.div 
                            variants={stagger}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: "-100px" }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                          >
                              {projects.map((project) => (
                                  <motion.div variants={fadeUp} key={project.id} className="h-full">
                                    <ProjectCard 
                                        item={project} 
                                        locale={locale} 
                                    />
                                  </motion.div>
                              ))}
                          </motion.div>
                      ) : (
                          <div className="text-center py-20 bg-surface/50 rounded-3xl border border-dashed border-border">
                              <p className="text-muted">{locale === "ar" ? "لا توجد مشاريع مضافة حالياً" : "No projects found for this program."}</p>
                          </div>
                      )}
                  </section>

              </div>
          </div>
      </div>
    </div>
  );
}
