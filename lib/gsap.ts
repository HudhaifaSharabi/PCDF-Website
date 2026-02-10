let gsapPromise: Promise<(typeof import("gsap"))["gsap"]> | null = null;

export async function loadGsap() {
  if (typeof window === "undefined") {
    return null;
  }

  if (!gsapPromise) {
    gsapPromise = (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      return gsap;
    })();
  }

  try {
    return await gsapPromise;
  } catch {
    gsapPromise = null;
    return null;
  }
}
