"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { incrementProgramView } from "../../app/actions";
import { motion } from "framer-motion";
import { ProgramItem, ProjectItem } from "../../lib/types";
import { Breadcrumbs } from "../ui/breadcrumbs";
import { withLocale } from "../../lib/locale";
import { Users, LayoutGrid, Eye } from "lucide-react";
import { ProjectCard } from "../projects/project-card";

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
      <section className="relative overflow-hidden h-[60vh] min-h-[500px]">
         <Image
            src={item.image || "/placeholder.jpg"}
            alt={content.title}
            fill
            className="object-cover"
            priority
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
         
         <div className="absolute inset-0 flex flex-col justify-end pb-16">
            <div className="container mx-auto px-4 max-w-7xl">
                <motion.div 
                    initial="hidden" 
                    animate="show" 
                    variants={stagger}
                    className="max-w-4xl"
                >
                    <motion.div variants={fadeUp} className="mb-6">
                        <Breadcrumbs
                           locale={locale}
                           items={[{ label: locale === "ar" ? "البرامج" : "Programs", href: withLocale(locale, "/programs") }]}
                           currentLabel={content.title}
                        />
                    </motion.div>
                    
                    <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                        <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                            {locale === "ar" ? "برنامج" : "Program"}
                        </span>
                        <span className="bg-white/10 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5">
                            <Eye size={12} />
                            {item.views || 0}
                        </span>
                    </motion.div>

                    <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                        {content.title}
                    </motion.h1>
                    
                    <motion.p variants={fadeUp} className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
                        {content.description}
                    </motion.p>
                </motion.div>
            </div>
         </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl -mt-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Main Content */}
              <div className="lg:col-span-12">
                  
                  {/* Stats Cards */}
                  <motion.div 
                    variants={stagger}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
                  >
                      {stats.map((stat, idx) => (
                          <motion.div variants={fadeUp} key={idx} className="bg-surface border border-border/60 p-6 rounded-2xl shadow-lg flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-full ${stat.color} bg-opacity-10 flex items-center justify-center text-${stat.color.replace('bg-', '')}`}>
                                  {/* Just passing the class directly usually works if configured in safelist, or inline style for bg */}
                                  <div className={`p-3 rounded-full text-white ${stat.color}`}>
                                      <stat.icon size={20} />
                                  </div>
                              </div>
                              <div>
                                  <div className="text-2xl font-bold text-text">{stat.value}</div>
                                  <div className="text-sm text-muted font-medium">{stat.label}</div>
                              </div>
                          </motion.div>
                      ))}
                  </motion.div>

                  {/* About Section - Full Width */}
                  <motion.section 
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true, margin: "-100px" }}
                     transition={{ duration: 0.6 }}
                     className="mb-16"
                  >
                      <div className="bg-surface border border-border/60 p-8 md:p-10 rounded-3xl shadow-sm">
                          <h3 className="text-2xl font-bold text-text mb-6 border-b border-border/40 pb-4">
                              {locale === "ar" ? "عن البرنامج" : "About Program"}
                          </h3>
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
                              <h2 className="text-3xl font-bold text-text mb-2">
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
                                  <motion.div variants={fadeUp} key={project.id}>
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
