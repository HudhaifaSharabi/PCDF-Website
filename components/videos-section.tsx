"use client";

import { useRef, useState } from "react";
import { useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "./language-provider";
import { Play, X } from "lucide-react";
import { cn } from "../lib/utils";
import { ChildrenIcon } from "./ui/children-icon";
import { loadGsap } from "../lib/gsap";

// Helper to extract YouTube video ID from various formats
const getYoutubeId = (url: string) => {
  if (!url || url === "#") return "jfKfPfyJRdk"; // placeholder
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&]{11})/
  );
  return match?.[1] || "jfKfPfyJRdk";
};

export function VideosSection() {
  const { t, direction } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeVideo, setActiveVideo] = useState<typeof items[0] | null>(null);

  // Fallback in case the translations aren't updated yet
  const heading = t.videos?.heading || "فيديوهات";
  const items = t.videos?.items || [];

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
  }, []);

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="relative w-full bg-surface text-text"
      dir={direction}
    >
      {/* Top Split Header */}
      <div ref={headingWrapRef} className="flex items-center gap-6 justify-center bg-white pt-12 sm:pt-20 pb-12 sm:pb-20 text-center ">
        <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
        <h2 className="text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl ">
          {heading}
        </h2>
        <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>          
      </div>

      {/* Blue Background Grid Area */}
      <div ref={gridWrapRef} className="w-full bg-[#00a3e0] pt-4 sm:pt-6 pb-12 sm:pb-20 px-6 relative border-y border-white/20">
        <div className="mx-auto flex w-full max-w-7xl flex-row justify-center gap-6 flex-wrap lg:flex-nowrap">
          {items.map((video, idx) => (
            <div 
              key={idx} 
              className="video-card flex flex-col items-center flex-1 min-w-[300px] max-w-sm w-full group cursor-pointer"
              onClick={() => setActiveVideo(video)}
            >
              {/* Top Number */}
              <div className="text-white font-bold text-2xl mb-4 transition-transform group-hover:-translate-y-1">
                {video.id}
              </div>
              
              {/* Image Container with White Border */}
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border-[3px] border-white shadow-xl transition-transform duration-500 group-hover:scale-105 group-hover:shadow-2xl">
                <Image
                  src={video.image}
                  alt={video.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/40 flex items-center justify-center">
                  {/* Play Button */}
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-white/20 backdrop-blur-md border border-white/50 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-8 w-8 ml-1 rtl:mr-1 rtl:ml-0" fill="currentColor" />
                  </div>
                </div>
              </div>
              
              {/* Bottom Title */}
              <div className="mt-6 text-white font-extrabold text-2xl transition-transform group-hover:translate-y-1">
                {video.title}
              </div>
            </div>
          ))}
        </div>

        {/* View All Videos Button */}
        <div ref={btnWrapRef} className="mt-12 flex justify-center">
          <a
            href="/videos"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-white px-8 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#00a3e0] hover:scale-105"
          >
            {direction === 'rtl' ? 'عرض كل الفيديوهات' : 'View All Videos'}
            <svg
              className="w-4 h-4 rtl:rotate-180 transition-transform duration-300 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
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
              src={`https://www.youtube.com/embed/${getYoutubeId(activeVideo.link)}?autoplay=1`}
              title={activeVideo.title}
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
