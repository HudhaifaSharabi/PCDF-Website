"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { cn } from "../../../lib/utils";
import { HomeIcon, ChevronLeft, ChevronRight, Eye, Target, Gem } from "lucide-react";
import { loadGsap } from "../../../lib/gsap";

type AboutPageClientProps = {
  locale: "ar" | "en";
};

export default function AboutPageClient({ locale }: AboutPageClientProps) {
  const isAr = locale === "ar";
  const dir = isAr ? "rtl" : "ltr";
  const bodyFontClass = isAr ? "font-body-ar" : "font-body-en";
  const headingClass = isAr ? "font-heading" : "font-heading";
  
  const title = isAr ? "من نحن" : "About Us";
  const breadcrumbHome = isAr ? "الرئيسية" : "Home";
  const heroImageSrc = "/yemen-young-girls-hero-rtl.jpg";

  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    const init = async () => {
      const gsap = await loadGsap();
      if (cancelled || !gsap || !containerRef.current) return;
      const el = containerRef.current;

      ctx = gsap.context(() => {
        // Hero Section Background Parallax & Animations
        gsap.fromTo(
          ".gsap-hero-bg",
          { scale: 1.15, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.5, ease: "power3.out" }
        );
        gsap.fromTo(
          ".gsap-hero-title",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: "power3.out" }
        );
        gsap.fromTo(
          ".gsap-hero-crumb",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.6, ease: "power3.out" }
        );

        gsap.to(".gsap-hero-bg", {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: ".gsap-hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // Section 2: Journey Text
        gsap.fromTo(
          ".gsap-journey-el",
          { opacity: 0, x: isAr ? 30 : -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".gsap-journey-section",
              start: "top 60%",
              once: true,
            },
          }
        );
        
        // Section 2: Journey Images Timeline
        const journeyImgTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".gsap-journey-section",
            start: "top 60%",
            once: true,
          },
          onComplete: () => {
            gsap.to(".gsap-journey-float", {
              y: -10,
              duration: 2.5,
              yoyo: true,
              repeat: -1,
              ease: "power1.inOut",
              stagger: 0.5,
            });
          }
        });

        journeyImgTl.fromTo(
          ".gsap-journey-img-wrapper",
          { opacity: 0, x: -150, filter: "blur(10px)" },
          {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power3.out",
          }
        );

        // Section 3: Vision/Mission/Values
        gsap.fromTo(
          ".gsap-card",
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".gsap-cards-section",
              start: "top 80%",
              once: true,
            },
          }
        );

        // Floating icons in the cards
        gsap.to(".gsap-icon", {
          y: -10,
          duration: 2,
          yoyo: true,
          repeat: -1,
          ease: "power1.inOut",
          stagger: {
            each: 0.3,
            from: "start",
          },
        });

        // Section 4: Goals
        gsap.fromTo(
          ".gsap-goal-title",
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".gsap-goals-section",
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".gsap-goal-item",
          { opacity: 0, x: isAr ? 30 : -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".gsap-goals-section",
              start: "top 75%",
              once: true,
            },
          }
        );
      }, el);
    };

    void init();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [isAr]);

  return (
    <main
      ref={containerRef}
      dir={dir}
      data-locale={locale}
      className={cn("bg-bg text-text min-h-screen", bodyFontClass)}
    >
      {/* SECTION 1: HERO */}
      <section className="gsap-hero-section relative w-full h-[350px] md:h-[400px] lg:h-[450px] overflow-hidden">
        {/* Background Image with GSAP Parallax */}
        <div className="absolute inset-x-0 -top-[20%] h-[140%] z-0">
          <Image
            src={heroImageSrc}
            alt={title}
            fill
            priority
            className="gsap-hero-bg object-cover object-center"
            sizes="100vw"
          />
          {/* Overlay gradient: Darker on the right where text is in RTL */}
          <div 
            className={cn(
              "absolute inset-0",
              isAr 
                ? "bg-gradient-to-l from-black/80 via-black/40 to-transparent" 
                : "bg-gradient-to-r from-black/80 via-black/40 to-transparent"
            )} 
          />
        </div>

        <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-center">
          <div className={cn("max-w-xl", isAr ? "ml-auto text-right" : "mr-auto text-left")}>
            <h1 className={cn("gsap-hero-title text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 drop-shadow-md opacity-0", headingClass)}>
              {title}
            </h1>

            <div className="gsap-hero-crumb opacity-0 flex items-center gap-2 text-white/90 text-sm md:text-base font-medium">
              <Link 
                href={`/${locale}`} 
                className="flex items-center gap-1.5 hover:text-brand-primary transition-colors"
              >
                <HomeIcon className="w-4 h-4" />
                <span>{breadcrumbHome}</span>
              </Link>
              
              {isAr ? <ChevronLeft className="w-4 h-4 text-white/60" /> : <ChevronRight className="w-4 h-4 text-white/60" />}
              
              <span className="text-white drop-shadow-sm">{title}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR JOURNEY */}
      <section className="gsap-journey-section relative py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Right Column (Text blocks in RTL) */}
            <div className="gsap-journey-text order-2 lg:order-1">
              <h2 className={cn("gsap-journey-el opacity-0 text-3xl md:text-4xl lg:text-5xl font-extrabold mb-8 !leading-snug text-brand-primary", headingClass)}>
                {isAr ? "رحلتنا بثلاث خطوات" : "Our Journey in Three Steps"}
              </h2>
              
              <div className="gsap-journey-el opacity-0 space-y-6 text-muted/90 text-lg md:text-xl leading-relaxed">
                {isAr ? (
                  <p className="text-justify font-medium">
                    مؤسسة الرعاية النفسية التنموية هي مؤسسة يمنية غير حكومية تقدم الدعم التنموي والإنساني والمساعدات للفئات الأكثر ضعفاً في اليمن، بما في ذلك تقديم خدمات العلاج والإرشاد النفسي والاجتماعي للأفراد والأسر الذين يعانون من مشكلات نفسية واجتماعية، كما تقدم المؤسسة البرامج التدريبية النفسية المتخصصة لمقدمي الخدمات في كل القطاعات. تأسست مؤسسة الرعاية النفسية التنموية نهاية العام ٢٠١٩م كنتاج للاحتياج الكبير لبناء قدرات المجتمعات المحلية المتضررة من النزاعات والاستجابة لاحتياجاتهم الإنسانية والإغاثية كالصحة والتعليم والتنمية. تعمل المؤسسة بترخيص من وزارة الشؤون الاجتماعية والعمل ونطاق عمل المؤسسة يشمل كل المحافظات اليمنية.
                  </p>
                ) : (
                  <p>
                    Psychiatric Care Developmental Foundation (PCDF) is a Yemeni non-governmental organization that provides developmental and humanitarian support and assistance to the most vulnerable groups in Yemen. This includes providing psychological and social counseling and treatment services to individuals and families suffering from psychological and social problems. The foundation also provides specialized psychological training programs for service providers in all sectors. PCDF was established at the end of 2019 as a result of the great need to build the capacities of local communities affected by conflicts and to respond to their humanitarian and relief needs such as health, education, and development. The foundation operates under a license from the Ministry of Social Affairs and Labor, and its scope of work covers all Yemeni governorates.
                  </p>
                )}
              </div>
            </div>

            {/* Left Column (Images in RTL) */}
            <div className="gsap-journey-img-wrapper opacity-0 order-1 lg:order-2 relative w-full aspect-[4/3] sm:aspect-square max-w-md mx-auto lg:max-w-none lg:mx-0">
              <div 
                className={cn(
                  "absolute top-[15%] bottom-0 w-[85%] rounded-[20px] border-[4px] border-brand-primary pointer-events-none z-0",
                  isAr ? "left-0" : "right-0"
                )}
              />
              
              <div 
                className={cn(
                  "gsap-journey-float absolute top-[2%] w-[75%] h-[80%] rounded-[32px] overflow-hidden shadow-2xl z-30 transition-transform duration-500 hover:scale-[1.02]",
                  isAr ? "left-[-13%]" : "right-[-13%]"
                )}
              >
                <div className="absolute inset-0 z-10" />
                <Image
                  src="/7-2.JPG"
                  alt={isAr ? "طالبات في المدرسة" : "Students at school"}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div 
                className={cn(
                  "gsap-journey-float absolute bottom-[-10%] w-[75%] h-[80%] rounded-[32px] overflow-hidden shadow-xl z-20 transition-transform duration-500 hover:scale-[1.02]",
                  isAr ? "right-[0%]" : "left-[0%]"
                )}
              >
                <div className="absolute inset-0 z-10" />
                <Image
                  src="/A7M00471.jpg"
                  alt={isAr ? "مستفيدون" : "Beneficiaries"}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: VISION, MISSION, VALUES */}
      <section className="gsap-cards-section relative py-20 lg:py-28 bg-[#17A3DD] overflow-hidden">
        <div className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-full max-w-[700px] h-[500px] opacity-40 pointer-events-none flex justify-center z-0">
          <Image 
            src="/Group 14.svg" 
            alt="Decorative background" 
            fill 
            className="object-contain object-top rotate-90 transition-transform duration-300"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Vision Card (Right in RTL) */}
            <div className={cn("gsap-card opacity-0 bg-[#F8F9FA] rounded-[32px] p-8 lg:p-10 flex flex-col items-center text-center shadow-lg", isAr ? "order-1" : "order-3")}>
              <div className="gsap-icon">
                <Eye className="w-16 h-16 text-brand-primary mb-6" strokeWidth={1.5} />
              </div>
              <h3 className={cn("text-3xl font-extrabold text-[#555] mb-6", headingClass)}>
                {isAr ? "الرؤية" : "Vision"}
              </h3>
              <p className="text-[#666] text-lg font-medium leading-relaxed">
                {isAr 
                  ? "مستقبل يتمكن فيه الأفراد المستضعفون في اليمن من تحقيق رفاههم، مما يسهم في بناء حياة أفضل للجميع." 
                  : "A future where vulnerable individuals in Yemen can achieve their well-being, contributing to building a better life for all."}
              </p>
            </div>

            {/* Mission Card (Center) */}
            <div className="gsap-card opacity-0 bg-[#F8F9FA] rounded-[32px] p-8 lg:p-10 flex flex-col items-center text-center shadow-lg order-2">
              <div className="gsap-icon">
                <Target className="w-16 h-16 text-brand-primary mb-6" strokeWidth={1.5} />
              </div>
              <h3 className={cn("text-3xl font-extrabold text-[#555] mb-6", headingClass)}>
                {isAr ? "الرسالة" : "Mission"}
              </h3>
              <p className="text-[#666] text-lg font-medium leading-relaxed">
                {isAr 
                  ? "تمكين الأفراد المستضعفين في اليمن من تعزيز رفاههم من خلال تسهيل الوصول إلى خدمات الصحة والحماية والتعليم." 
                  : "Empowering vulnerable individuals in Yemen to enhance their well-being by facilitating access to health, protection, and education services."}
              </p>
            </div>

            {/* Values Card (Left in RTL) */}
            <div className={cn("gsap-card opacity-0 bg-[#F8F9FA] rounded-[32px] p-8 lg:p-10 flex flex-col items-center text-center shadow-lg", isAr ? "order-3" : "order-1")}>
              <div className="gsap-icon">
                <Gem className="w-16 h-16 text-brand-primary mb-6" strokeWidth={1.5} />
              </div>
              <h3 className={cn("text-3xl font-extrabold text-[#555] mb-6", headingClass)}>
                {isAr ? "القيم" : "Values"}
              </h3>
              <div className="w-full">
                <ul className="text-[#666] text-lg font-medium grid grid-cols-2 gap-x-4 gap-y-3 mx-auto text-start">
                  {isAr ? (
                    <>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />الإنسانية.</li>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />الحياد.</li>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />الشفافية.</li>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />المسؤولية.</li>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />الكفاءة.</li>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />الاستقلال.</li>
                      <li className="flex items-center gap-2 col-span-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />الشراكة والعمل الجماعي.</li>
                    </>
                  ) : (
                    <>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />Humanity</li>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />Neutrality</li>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />Transparency</li>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />Responsibility</li>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />Efficiency</li>
                      <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />Independence</li>
                      <li className="flex items-center gap-2 col-span-2"><span className="w-2 h-2 rounded-full bg-brand-primary shrink-0" />Partnership and Teamwork</li>
                    </>
                  )}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: GOALS */}
      <section className="gsap-goals-section relative py-20 lg:py-28 bg-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className={cn("max-w-5xl", isAr ? "ml-auto" : "mr-auto")}>
            <h2 className={cn(
              "gsap-goal-title opacity-0 text-3xl md:text-4xl lg:text-5xl font-extrabold mb-12 text-primary",
              headingClass,
              isAr ? "text-right" : "text-left"
            )}>
              {isAr ? "الأهداف" : "Our Goals"}
            </h2>

            <ul className="space-y-6">
              {isAr ? (
                <>
                  <li className="gsap-goal-item opacity-0 flex items-start gap-4 group">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-primary shrink-0 mt-2.5 transition-transform duration-300 group-hover:scale-150" />
                    <span className="text-xl font-medium text-[#666] leading-relaxed transition-colors duration-300 group-hover:text-text">العمل على تعزيز الوعي الفردي والجماعي بالصحة النفسية والاجتماعية من خلال تقديم البرامج المتخصصة في الصحة النفسية والإرشاد النفسي والاجتماعي.</span>
                  </li>
                  <li className="gsap-goal-item opacity-0 flex items-start gap-4 group">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-primary shrink-0 mt-2.5 transition-transform duration-300 group-hover:scale-150" />
                    <span className="text-xl font-medium text-[#666] leading-relaxed transition-colors duration-300 group-hover:text-text">السعي لتأمين الدعم اللازم وتحقيق الوقاية والعلاج النفسي والاجتماعي أثناء وبعد الأزمات والكوارث بكافة أشكالها.</span>
                  </li>
                  <li className="gsap-goal-item opacity-0 flex items-start gap-4 group">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-primary shrink-0 mt-2.5 transition-transform duration-300 group-hover:scale-150" />
                    <span className="text-xl font-medium text-[#666] leading-relaxed transition-colors duration-300 group-hover:text-text">توفير بيئة آمنة وصحية نفسياً لذوي الاحتياجات الخاصة والفئات الأكثر عرضة للخطر وفق مبادئ حقوق الإنسان.</span>
                  </li>
                  <li className="gsap-goal-item opacity-0 flex items-start gap-4 group">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-primary shrink-0 mt-2.5 transition-transform duration-300 group-hover:scale-150" />
                    <span className="text-xl font-medium text-[#666] leading-relaxed transition-colors duration-300 group-hover:text-text">المساهمة في تعزيز وصول فرص التعليم لكافة فئات المجتمع.</span>
                  </li>
                  <li className="gsap-goal-item opacity-0 flex items-start gap-4 group">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-primary shrink-0 mt-2.5 transition-transform duration-300 group-hover:scale-150" />
                    <span className="text-xl font-medium text-[#666] leading-relaxed transition-colors duration-300 group-hover:text-text">المساهمة في التمكين الاقتصادي لكافة فئات المجتمع وتعزيز سبل المعيشة لتحقيق التنمية المستدامة.</span>
                  </li>
                </>
              ) : (
                <>
                  <li className="gsap-goal-item opacity-0 flex items-start gap-4 group">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-primary shrink-0 mt-2.5 transition-transform duration-300 group-hover:scale-150" />
                    <span className="text-xl font-medium text-[#666] leading-relaxed transition-colors duration-300 group-hover:text-text">Promote individual and collective awareness of mental and social health by providing specialized programs in mental health and psychosocial counseling.</span>
                  </li>
                  <li className="gsap-goal-item opacity-0 flex items-start gap-4 group">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-primary shrink-0 mt-2.5 transition-transform duration-300 group-hover:scale-150" />
                    <span className="text-xl font-medium text-[#666] leading-relaxed transition-colors duration-300 group-hover:text-text">Strive to secure necessary support and achieve psychosocial prevention and treatment during and after crises and disasters of all kinds.</span>
                  </li>
                  <li className="gsap-goal-item opacity-0 flex items-start gap-4 group">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-primary shrink-0 mt-2.5 transition-transform duration-300 group-hover:scale-150" />
                    <span className="text-xl font-medium text-[#666] leading-relaxed transition-colors duration-300 group-hover:text-text">Provide a safe and psychologically healthy environment for people with special needs and the most vulnerable groups in accordance with human rights principles.</span>
                  </li>
                  <li className="gsap-goal-item opacity-0 flex items-start gap-4 group">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-primary shrink-0 mt-2.5 transition-transform duration-300 group-hover:scale-150" />
                    <span className="text-xl font-medium text-[#666] leading-relaxed transition-colors duration-300 group-hover:text-text">Contribute to enhancing access to educational opportunities for all segments of society.</span>
                  </li>
                  <li className="gsap-goal-item opacity-0 flex items-start gap-4 group">
                    <span className="w-2.5 h-2.5 rounded-full bg-brand-primary shrink-0 mt-2.5 transition-transform duration-300 group-hover:scale-150" />
                    <span className="text-xl font-medium text-[#666] leading-relaxed transition-colors duration-300 group-hover:text-text">Contribute to economic empowerment for all segments of society and enhance livelihoods to achieve sustainable development.</span>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
