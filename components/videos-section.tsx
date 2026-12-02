"use client";

import { useRef, useState } from "react";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./language-provider";
import { Play, X } from "lucide-react";
import { cn } from "../lib/utils";
import { isExternalHref, withLocale } from "../lib/locale";
import { ChildrenIcon } from "./ui/children-icon";
import { loadGsap } from "../lib/gsap";
import type { VideosSection as VideosSectionType, VideoItem } from "../src/lib/server/get-homepage";

// Helper to extract YouTube video ID from various formats
const extractYouTubeId = (input: string): string => {
  if (!input || input === "#") return "jfKfPfyJRdk"; // placeholder
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const urlObj = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    if (urlObj.hostname.includes("youtu.be")) {
      const id = urlObj.pathname.replace("/", "");
      if (/^[a-zA-Z0-9_-]{11}$/.test(id)) return id;
    }
    if (urlObj.hostname.includes("youtube.com")) {
      const v = urlObj.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const match = urlObj.pathname.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
      if (match) return match[1];
    }
  } catch {}

  const match = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&]{11})/
  );
  return match?.[1] || "jfKfPfyJRdk";
};

export function VideosSection({ data }: { data?: VideosSectionType }) {
  const { direction, language: locale } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const headingWrapRef = useRef<HTMLDivElement>(null);
  const gridWrapRef = useRef<HTMLDivElement>(null);
  const btnWrapRef = useRef<HTMLDivElement>(null);

  // GSAP Entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    const run = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap) return;

      const heading = headingWrapRef.current;
      const blueBg = gridWrapRef.current;
      const cards = section.querySelectorAll('.video-card');
      const btn = btnWrapRef.current;

      if (heading) gsap.set(heading, { opacity: 0, y: -30 });
      if (blueBg) gsap.set(blueBg, { transformOrigin: 'top center', scaleY: 0, opacity: 0 });
      if (cards.length) gsap.set(cards, { opacity: 0, scale: 0.5, rotate: -10 });
      if (btn) gsap.set(btn, { opacity: 0, y: 20 });

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top 85%', once: true },
        });

        if (heading) tl.to(heading, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 0);
        if (blueBg) tl.to(blueBg, { scaleY: 1, opacity: 1, duration: 1, ease: 'power3.inOut' }, 0.2);
        
        if (cards.length) {
          tl.to(cards, {
            opacity: 1, scale: 1, rotate: 0, duration: 0.8, stagger: 0.1, ease: 'back.out(1.5)'
          }, 0.8);
        }

        if (btn) tl.to(btn, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 1.0);

      }, section);
    };

    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      void run();
    }, { rootMargin: '100px' });
    obs.observe(section);

    return () => { cancelled = true; obs.disconnect(); ctx?.revert(); };
  }, [data]);

  if (!data || !data.videos || data.videos.length === 0) return null;

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="relative w-full bg-[#00a3e0] text-text"
      dir={direction}
    >
      {/* Header matching content background with no vertical gaps */}
      <div ref={headingWrapRef} className="flex items-center gap-6 justify-center bg-[#00a3e0] py-0 px-6 text-center">
        <div className="h-0.5 w-20 sm:w-40 bg-white/60 rounded-3xl"></div>
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
          {data.title || "فيديوهات"}
        </h2>
        <div className="h-0.5 w-20 sm:w-40 bg-white/60 rounded-3xl"></div>
      </div>

      {/* Blue Background Grid Area */}
      <div ref={gridWrapRef} className="w-full bg-[#00a3e0] pt-0 pb-12 sm:pb-20 px-6 relative">
        <div className="mx-auto flex w-full max-w-7xl flex-row justify-center gap-6 flex-wrap lg:flex-nowrap">
          {data.videos.map((video, idx) => {
            const url = video.video_url || (video as any).youtube_url || (video as any).youtube_id || (video as any).youtubeId || "";
            const ytId = extractYouTubeId(url);
            const thumbnail = `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
              
            return (
              <div 
                key={video.id || idx} 
                className="video-card flex flex-col items-center flex-1 min-w-[300px] max-w-sm w-full group cursor-pointer"
                onClick={() => setActiveVideo(video)}
              >
                {/* Top Number */}
                <div className="text-white font-bold text-2xl mb-4 transition-transform group-hover:-translate-y-1">
                  0{idx + 1}
                </div>
                
                {/* Image Container */}
                <div className="relative w-full aspect-video rounded-xl overflow-hidden border-[3px] border-white shadow-xl transition-transform duration-500 group-hover:scale-[1.04] group-hover:shadow-2xl bg-bg/60">
                  <Image
                    src={thumbnail}
                    alt={video.title || "Video thumbnail"}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700"
                  />
                  <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20 flex items-center justify-center z-20">
                    {/* Play Button matching VideoGalleryClient */}
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#00a3e0] shadow-md transition-transform duration-300 group-hover:scale-110">
                      <svg viewBox="0 0 24 24" className="h-6 w-6 ml-1 rtl:mr-1 rtl:ml-0">
                        <path fill="currentColor" d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
              
              {/* Bottom Title */}
              {/* <div className="mt-6 text-white font-extrabold text-2xl transition-transform group-hover:translate-y-1 text-center">
                {video.title}
              </div> */}
            </div>
            );
          })}
        </div>

        {/* View All Videos Button */}
        {data.button_text && data.button_link && (
          <div ref={btnWrapRef} className="mt-12 flex justify-center">
            <Link
              href={isExternalHref(data.button_link) ? data.button_link : withLocale(locale, data.button_link)}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-white px-8 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#00a3e0] hover:scale-105"
            >
              {data.button_text}
              <svg
                className="w-4 h-4 rtl:rotate-180 transition-transform duration-300 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        )}
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          {/* Close Button */}
          <button 
            className="absolute top-6 right-6 z-[110] text-white/70 hover:text-white transition-colors"
            onClick={() => setActiveVideo(null)}
          >
            <X className="h-10 w-10" />
            <span className="sr-only">Close Video</span>
          </button>

          <div 
            className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl ring-1 ring-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${extractYouTubeId(activeVideo.video_url || "")}?autoplay=1`}
              title={activeVideo.title || "Video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
}
