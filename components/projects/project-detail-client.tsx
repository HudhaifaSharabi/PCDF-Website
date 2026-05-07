"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { incrementProjectView } from "../../app/actions";
import { ProjectItem } from "../../lib/types";
import { Breadcrumbs } from "../ui/breadcrumbs";
import {
  Calendar,
  CheckCircle2,
  Facebook,
  Linkedin,
  MonitorPlay,
  Share2,
  Twitter,
  Link as LinkIcon,
  MessageCircle,
  FileText,
  Image as ImageIcon,
  Newspaper,
  Info,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import { withLocale } from "../../lib/locale";

import { motion } from "framer-motion";

interface ProjectDetailClientProps {
  item: ProjectItem;
  locale: "ar" | "en";
}

export function ProjectDetailClient({ item, locale }: ProjectDetailClientProps) {
  // @ts-ignore
  const content = item.content[locale];
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const hasIncrementedRef = useRef(false);
  
  const sectionLabel = locale === "ar" ? "المشاريع" : "Projects";
  const sectionHref = withLocale(locale, "/projects");
  const shareLabel = locale === "ar" ? "مشاركة" : "Share";
  const copyLabel = locale === "ar" ? "نسخ الرابط" : "Copy link";
  const copiedLabel = locale === "ar" ? "تم النسخ" : "Copied";
  const canShare = shareUrl.length > 0;

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    setShareUrl(window.location.href);

    const storageKey = `viewed_project_${item.slug}`;
    const hasViewed = sessionStorage.getItem(storageKey);

    if (item.slug && !hasIncrementedRef.current && !hasViewed) {
      hasIncrementedRef.current = true;
      sessionStorage.setItem(storageKey, "true");
      void incrementProjectView(item.slug);
    }
  }, [item.slug]);

  useEffect(() => {
    if (!copied) return;
    const timeoutId = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  const handleCopy = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
       const textarea = document.createElement("textarea");
       textarea.value = shareUrl;
       textarea.style.position = "fixed";
       textarea.style.opacity = "0";
       document.body.appendChild(textarea);
       textarea.select();
       document.execCommand("copy");
       document.body.removeChild(textarea);
       setCopied(true);
    }
  };

  const shareLinks = useMemo(() => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(content?.title ?? "");
    const labels =
      locale === "ar"
        ? {
            facebook: "فيسبوك",
            twitter: "إكس",
            linkedin: "لينكدإن",
            whatsapp: "واتساب",
          }
        : {
            facebook: "Facebook",
            twitter: "X",
            linkedin: "LinkedIn",
            whatsapp: "WhatsApp",
          };
    return [
      {
        id: "facebook",
        label: labels.facebook,
        href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        icon: Facebook,
      },
      {
        id: "twitter",
        label: labels.twitter,
        href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
        icon: Twitter,
      },
      {
        id: "linkedin",
        label: labels.linkedin,
        href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
        icon: Linkedin,
      },
      {
        id: "whatsapp",
        label: labels.whatsapp,
        href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
        icon: MessageCircle,
      },
    ];
  }, [content?.title, locale, shareUrl]);

  const navLinks = [
    {
      label: locale === "ar" ? "عن المشروع" : "About Project",
      icon: Info,
      href: "#", // Current page
      active: true,
    },
    {
      label: locale === "ar" ? "أخبار المشروع" : "Project News",
      icon: Newspaper,
      href: withLocale(locale, `/news?project=${item.slug}`),
      active: false,
    },
    {
      label: locale === "ar" ? "صور المشروع" : "Project Photos",
      icon: ImageIcon,
      href: withLocale(locale, `/gallery?project=${item.slug}`),
      active: false,
    },
    {
      label: locale === "ar" ? "قصص نجاح" : "Success Stories",
      icon: FileText,
      href: withLocale(locale, `/success-stories?project=${item.slug}`),
      active: false,
    },
  ];

  return (
    <div className="bg-bg/50 dark:bg-bg min-h-screen pt-28">
        <main className="container mx-auto px-4 py-8 max-w-7xl">
        <Breadcrumbs
          locale={locale}
          items={[{ label: sectionLabel, href: sectionHref }]}
          currentLabel={content.title}
          showCurrent={true}
        />

        <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
        >
            
            {/* Sidebar Navigation */}
            <motion.div variants={fadeIn} className="lg:col-span-3 order-2 lg:order-1">
                <div className="sticky top-32 space-y-6">
                    <div className="bg-surface border border-border/60 rounded-3xl p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-text mb-4 border-b border-border/40 pb-2">
                             {locale === "ar" ? "تصفح المشروع" : "Browse Project"}
                        </h3>
                        <nav className="flex flex-col gap-2">
                            {navLinks.map((link, idx) => (
                                <Link
                                    key={idx}
                                    href={link.href}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                                        link.active 
                                        ? "bg-primary text-white shadow-lg shadow-primary/20 font-semibold" 
                                        : "text-muted hover:bg-surface/80 hover:text-primary"
                                     }`}
                                >
                                    <link.icon size={18} />
                                    <span className="text-sm">{link.label}</span>
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Share Card */}
                    <div className="bg-surface border border-border/60 rounded-3xl p-6 shadow-sm">
                         <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-bold text-text">{shareLabel}</h3>
                            <Share2 size={16} className="text-muted" />
                         </div>
                         <div className="flex flex-col gap-3">
                            <div className="flex flex-wrap gap-2">
                                {shareLinks.map((link) => (
                                    <a
                                        key={link.id}
                                        href={canShare ? link.href : "#"}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={link.label}
                                        className={`flex items-center justify-center w-10 h-10 rounded-full border border-border/60 bg-surface text-muted transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary ${
                                            canShare ? "" : "pointer-events-none opacity-60"
                                        }`}
                                    >
                                        <link.icon size={18} />
                                    </a>
                                ))}
                            </div>
                            <button
                                onClick={handleCopy}
                                className="w-full flex items-center justify-center gap-2 bg-bg hover:bg-border/20 border border-border rounded-xl py-2.5 text-xs font-semibold text-muted transition-colors"
                            >
                                <LinkIcon size={14} />
                                {copied ? copiedLabel : copyLabel}
                            </button>
                         </div>
                    </div>
                </div>
            </motion.div>

            {/* Main Content Area */}
            <motion.article variants={fadeIn} className="lg:col-span-9 order-1 lg:order-2">
                {/* Hero Section */}
                <header className="mb-8">
                    <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted mb-4">
                        <span className="flex items-center gap-1.5">
                            <Calendar size={15} />
                            {/* @ts-ignore */}
                            {locale === 'ar' ? 'فترة المشروع: ' : 'Period: '}
                            {/* @ts-ignore */}
                            {item.period}
                        </span>
                        {/* @ts-ignore */}
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${item.status === 'active' ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-surface text-muted border border-border/60'}`}>
                            <CheckCircle2 size={12} />
                            {/* @ts-ignore */}
                            {item.status === 'active' ? (locale === 'ar' ? 'نشط' : 'Active') : (locale === 'ar' ? 'مكتمل' : 'Completed')}
                        </span>
                    </div>
                
                    <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-text leading-tight mb-6">
                        {content.title}
                    </h1>

                    <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/10 dark:shadow-none mb-10 border border-border/60 dark:border-border/20">
                        <Image 
                            src={item.image || "/placeholder.jpg"} 
                            alt={content.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </header>

                {/* Dynamic Stats Cards */}
                {(content.beneficiaries || content.donor || content.location) && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                        {content.beneficiaries && (
                            <div className="bg-surface border border-border/60 p-5 rounded-2xl shadow-sm flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    {content.beneficiaries_icon && (LucideIcons as any)[content.beneficiaries_icon] 
                                        ? (() => { const Icon = (LucideIcons as any)[content.beneficiaries_icon]; return <Icon size={24} />; })()
                                        : <LucideIcons.Users size={24} />
                                    }
                                </div>
                                <div>
                                    <div className="text-sm text-muted font-medium mb-1">{locale === "ar" ? "عدد المستفيدين" : "Beneficiaries"}</div>
                                    <div className="text-xl font-bold text-text">{content.beneficiaries}</div>
                                </div>
                            </div>
                        )}
                        
                        {content.donor && (
                            <div className="bg-surface border border-border/60 p-5 rounded-2xl shadow-sm flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    {content.donor_icon && (LucideIcons as any)[content.donor_icon] 
                                        ? (() => { const Icon = (LucideIcons as any)[content.donor_icon]; return <Icon size={24} />; })()
                                        : <LucideIcons.HeartHandshake size={24} />
                                    }
                                </div>
                                <div>
                                    <div className="text-sm text-muted font-medium mb-1">{locale === "ar" ? "الجهة المانحة" : "Donor"}</div>
                                    <div className="text-xl font-bold text-text">{content.donor}</div>
                                </div>
                            </div>
                        )}

                        {content.location && (
                            <div className="bg-surface border border-border/60 p-5 rounded-2xl shadow-sm flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    {content.location_icon && (LucideIcons as any)[content.location_icon] 
                                        ? (() => { const Icon = (LucideIcons as any)[content.location_icon]; return <Icon size={24} />; })()
                                        : <LucideIcons.MapPin size={24} />
                                    }
                                </div>
                                <div>
                                    <div className="text-sm text-muted font-medium mb-1">{locale === "ar" ? "المكان" : "Location"}</div>
                                    <div className="text-xl font-bold text-text">{content.location}</div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <div className="prose prose-lg dark:prose-invert max-w-none 
                    prose-headings:font-bold prose-headings:text-text
                    prose-p:text-muted prose-p:leading-relaxed
                    prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                    prose-strong:text-text
                    prose-img:rounded-2xl prose-img:shadow-lg">
                    <div dangerouslySetInnerHTML={{ __html: content.content }} />
                </div>
            </motion.article>

        </motion.div>
        </main>
    </div>
  );
}
