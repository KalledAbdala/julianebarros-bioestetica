import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useScrollEntrance(containerRef) {
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const context = gsap.context(() => {
      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        // O hero entra em etapas para guiar o olhar sem fazer todo o bloco surgir de uma vez.
        const heroIntro = gsap.timeline({ defaults: { ease: "power3.out" } });
        heroIntro
          .from(".hero-copy .section-eyebrow", { y: 14, autoAlpha: 0, duration: 0.55 })
          .from(".hero-intro", { y: 18, autoAlpha: 0, duration: 0.55 }, "-=0.28")
          .from(".hero h1", { y: 34, autoAlpha: 0, duration: 0.9 }, "-=0.2")
          .from(".hero-description", { y: 20, autoAlpha: 0, duration: 0.65 }, "-=0.38")
          .from(".hero-actions > *", { y: 14, autoAlpha: 0, duration: 0.5, stagger: 0.12 }, "-=0.28")
          .from(".hero-note", { y: 12, autoAlpha: 0, duration: 0.5 }, "-=0.2");

        gsap.fromTo(".hero-visual", {
          y: 26,
          autoAlpha: 0,
        }, {
          y: 0,
          autoAlpha: 1,
          duration: 1.15,
          delay: 0.18,
          ease: "power3.out",
        });
        gsap.fromTo(".hero-photo", {
          scale: 0.96,
          rotation: -1.2,
        }, {
          scale: 1,
          rotation: 0,
          duration: 1.5,
          delay: 0.2,
          ease: "power2.out",
          transformOrigin: "50% 50%",
        });

        gsap.utils.toArray("[data-reveal]").forEach((element) => {
          gsap.fromTo(element, { y: 28, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray(".professional-facts li").forEach((element, index) => {
          gsap.from(element, {
            x: -18,
            opacity: 0,
            duration: 0.55,
            delay: index * 0.06,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          });
        });

        gsap.to(".orbit-one", {
          rotation: 360,
          duration: 76,
          ease: "none",
          repeat: -1,
          transformOrigin: "center center",
        });
        gsap.to(".orbit-two", {
          rotation: -360,
          duration: 92,
          ease: "none",
          repeat: -1,
          transformOrigin: "center center",
        });
        gsap.to(".hero-sticker", {
          y: -7,
          rotation: -2,
          duration: 2.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
        gsap.to(".hero-note > span", {
          rotation: 90,
          scale: 1.12,
          duration: 2.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          transformOrigin: "center center",
        });
        gsap.from(".site-footer > *", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: ".site-footer", start: "top 92%", once: true },
        });

        const hoverMotion = [
          [".button, .nav-contact, .menu-toggle", { y: -3, scale: 1.035 }, { y: 0, scale: 1 }],
          [".brand-monogram", { scale: 1.08, rotation: 5 }, { scale: 1, rotation: 0 }],
          [".service-card", { x: 5 }, { x: 0 }],
          [".service-arrow", { x: 4, y: -4, rotation: 6, scale: 1.08 }, { x: 0, y: 0, rotation: 0, scale: 1 }],
          [".gallery-media-frame", { y: -5, borderColor: "#dfb9b8", boxShadow: "0 18px 34px #160d1838" }, { y: 0, borderColor: "#f8f1e929", boxShadow: "0 0 0 #0000" }],
          [".professional-facts li", { x: 5 }, { x: 0 }],
          [".gallery-hint span", { rotation: 90, scale: 1.08 }, { rotation: 0, scale: 1 }],
          [".footer-instagram, .text-link", { x: 3 }, { x: 0 }],
        ];
        const cleanups = [];

        hoverMotion.forEach(([selector, enter, leave]) => {
          gsap.utils.toArray(selector).forEach((element) => {
            const onEnter = () => gsap.to(element, { ...enter, duration: 0.28, ease: "power2.out", overwrite: "auto" });
            const onLeave = () => gsap.to(element, { ...leave, duration: 0.38, ease: "power2.out", overwrite: "auto" });
            element.addEventListener("pointerenter", onEnter);
            element.addEventListener("pointerleave", onLeave);
            cleanups.push(() => {
              element.removeEventListener("pointerenter", onEnter);
              element.removeEventListener("pointerleave", onLeave);
              gsap.killTweensOf(element);
            });
          });
        });

        return () => cleanups.forEach((cleanup) => cleanup());
      });

      return () => motion.revert();
    }, container);

    return () => context.revert();
  }, [containerRef]);
}
