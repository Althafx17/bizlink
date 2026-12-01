"use client";

import { useLayoutEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    const onLenisScroll = () => ScrollTrigger.update();

    gsap.ticker.add(onTick);
    lenis.on("scroll", onLenisScroll);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      const revealElements = gsap.utils.toArray<HTMLElement>("[data-gsap-reveal], main > section");
      revealElements.forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              once: true,
            },
          },
        );
      });
    }, root);

    return () => {
      context.revert();
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
