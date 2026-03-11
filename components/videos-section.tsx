"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "./language-provider";
import { Play, X } from "lucide-react";
import { cn } from "../lib/utils";
import { ChildrenIcon } from "./ui/children-icon";
import { useScrollReveal } from "../hooks/useScrollReveal";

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

  const headingReveal = useScrollReveal<HTMLDivElement>({ from: { opacity: 0, y: 40 }, start: "top 88%" });
  const gridReveal = useScrollReveal<HTMLDivElement>({ targets: ".video-card", from: { opacity: 0, y: 70, scale: 0.95 }, start: "top 82%" });
  const btnReveal = useScrollReveal<HTMLDivElement>({ from: { opacity: 0, y: 30 }, start: "top 92%", delay: 0.5 });

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="relative w-full bg-surface text-text"
      dir={direction}
    >
      {/* Top Split Header */}
      <div ref={headingReveal} className="flex items-center gap-6 justify-center bg-white py-16 text-center">
       <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>
            <div className="flex -space-x-2 rtl:space-x-reverse">
              {/* Decorative icon matching the screenshot */}
              <h2 className="mb-4 text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
                {heading}
              </h2>
            </div>
            <div className="h-0.5 w-40 bg-slate-300 dark:bg-slate-700 rounded-3xl"></div>          
      </div>

      {/* Blue Background Grid Area */}
      <div className="w-full bg-[#00a3e0] py-16 px-6 relative border-y border-white/20">
        <div ref={gridReveal} className="mx-auto flex w-full max-w-7xl flex-row justify-center gap-6 flex-wrap lg:flex-nowrap">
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
        <div ref={btnReveal} className="mt-12 flex justify-center">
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
