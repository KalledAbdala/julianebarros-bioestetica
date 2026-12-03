import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionEyebrow from "../ui/SectionEyebrow.jsx";
import FlexCarousel from "../ui/FlexCarousel.jsx";
import { galleryMedia } from "../../data/galleryMedia.js";
import "../../styles/gallery.css";

gsap.registerPlugin(ScrollTrigger);

const galleryTabs = [
  { id: "all", label: "Tudo" },
  { id: "videos", label: "Vídeos" },
  { id: "results", label: "Antes e depois" },
  { id: "behind", label: "Bastidores" },
];

function groupMedia(items, maxItemsPerPanel = 3) {
  const panelCount = Math.ceil(items.length / maxItemsPerPanel);
  if (!panelCount) return [];

  const baseSize = Math.floor(items.length / panelCount);
  const largerPanels = items.length % panelCount;
  let offset = 0;

  return Array.from({ length: panelCount }, (_, index) => {
    const size = baseSize + (index < largerPanels ? 1 : 0);
    const panel = items.slice(offset, offset + size);
    offset += size;
    return panel;
  });
}

function MediaCard({ item, index }) {
  return (
    <figure className={`gallery-media gallery-media-${index + 1}`}>
      <div className="gallery-media-frame">
        {item.type === "video" ? (
          <video
            src={item.src}
            controls
            playsInline
            muted
            loop
            preload="metadata"
            aria-label={item.alt}
          />
        ) : (
          <img src={item.src} alt={item.alt} loading="lazy" />
        )}
      </div>
      <figcaption><span>{item.category}</span><strong>{item.caption}</strong></figcaption>
    </figure>
  );
}

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState("all");
  const sectionRef = useRef(null);
  const carouselWrapRef = useRef(null);
  const carouselApiRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const setCarouselApi = useCallback((api) => {
    carouselApiRef.current = api;
  }, []);
  const visiblePhotos = galleryMedia.filter((item) => item.type === "image"
    && (activeTab === "all" || item.collection === activeTab));
  const visibleVideos = galleryMedia.filter((item) => item.type === "video"
    && (activeTab === "all" || activeTab === "videos"));
  const panels = groupMedia(visibleVideos);

  useEffect(() => {
    const gallery = stageRef.current;
    if (!gallery || !("IntersectionObserver" in window)) return undefined;

    const videos = Array.from(gallery.querySelectorAll("video"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting && !document.hidden) {
          target.muted = true;
          target.play().catch(() => {
            // Se o navegador bloquear o autoplay, os controles permitem iniciar manualmente.
          });
        } else {
          target.pause();
        }
      });
    }, { threshold: 0.01 });

    videos.forEach((video) => observer.observe(video));
    const handleVisibility = () => {
      if (document.hidden) {
        videos.forEach((video) => video.pause());
      } else {
        videos.forEach((video) => {
          observer.unobserve(video);
          observer.observe(video);
        });
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      videos.forEach((video) => video.pause());
    };
  }, [activeTab]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const carousel = carouselWrapRef.current;
    if (!section || !carousel || visiblePhotos.length < 2) return undefined;

    const context = gsap.context(() => {
      const motion = gsap.matchMedia();
      motion.add("(min-width: 761px) and (prefers-reduced-motion: no-preference)", () => {
        const scrollDistance = () => Math.max(window.innerHeight * 1.2, (visiblePhotos.length - 1) * 180);
        const pin = ScrollTrigger.create({
          trigger: carousel,
          start: "top top+=82",
          end: () => `+=${scrollDistance()}`,
          pin: carousel,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => carouselApiRef.current?.seek(self.progress),
          onRefresh: (self) => carouselApiRef.current?.seek(self.progress),
        });

        return () => pin.kill();
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => motion.revert();
    }, section);

    return () => context.revert();
  }, [activeTab, visiblePhotos.length]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!section || !stage || !track) return undefined;

    const context = gsap.context(() => {
      const motion = gsap.matchMedia();
      motion.add("(min-width: 761px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => Math.max(0, track.scrollWidth - stage.clientWidth);
        const horizontalTween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top top+=82",
            end: () => `+=${distance()}`,
            pin: stage,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.utils.toArray(".gallery-media", stage).forEach((card) => {
          gsap.fromTo(card, { y: 22, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 0.48,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: "left 92%",
              toggleActions: "play none none reverse",
            },
          });
        });

        return () => ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger === stage || stage.contains(trigger.trigger)) trigger.kill();
        });
      });
      ScrollTrigger.refresh();
      return () => motion.revert();
    }, section);

    return () => context.revert();
  }, [activeTab, visibleVideos.length]);

  return (
    <section className="gallery-section" id="galeria" ref={sectionRef}>
      <div className="gallery-intro section-pad" data-reveal>
        <div className="section-heading gallery-heading">
          <div>
            <SectionEyebrow number="03">Um olhar de perto</SectionEyebrow>
            <h2>Beleza que vive nos <em>detalhes.</em></h2>
          </div>
          <p>Resultados, bastidores e registros dos cuidados realizados na clínica.</p>
        </div>
        <p className="gallery-hint"><span aria-hidden="true">↔</span> Continue rolando para atravessar a galeria</p>
      </div>

      <div className="gallery-content">
        <div className="gallery-tabs" role="tablist" aria-label="Filtrar galeria">
          {galleryTabs.map((tab) => (
            <button
              key={tab.id}
              id={`gallery-tab-${tab.id}`}
              className={activeTab === tab.id ? "gallery-tab is-active" : "gallery-tab"}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls="gallery-panel"
              tabIndex={activeTab === tab.id ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => {
                const currentIndex = galleryTabs.findIndex((item) => item.id === tab.id);
                let nextIndex = currentIndex;
                if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % galleryTabs.length;
                if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex - 1 + galleryTabs.length) % galleryTabs.length;
                if (event.key === "Home") nextIndex = 0;
                if (event.key === "End") nextIndex = galleryTabs.length - 1;
                if (nextIndex !== currentIndex) {
                  event.preventDefault();
                  const nextTab = galleryTabs[nextIndex];
                  setActiveTab(nextTab.id);
                  document.getElementById(`gallery-tab-${nextTab.id}`)?.focus();
                }
              }}
            >
              {tab.label}
              <span>{tab.id === "all"
                ? galleryMedia.length
                : galleryMedia.filter((item) => item.collection === tab.id).length}</span>
            </button>
          ))}
        </div>

      </div>

      {activeTab !== "videos" && visiblePhotos.length > 0 && (
        <div className="gallery-carousel-wrap" data-reveal ref={carouselWrapRef}>
          <FlexCarousel
            items={visiblePhotos.map((item) => ({
              src: item.src,
              alt: item.alt,
              title: item.caption,
              subtitle: item.category,
            }))}
            className="gallery-flex-carousel"
            preset="ribbon"
            intro="deal"
            fit="natural"
            cardHeight={0.68}
            gap={18}
            radius={6}
            bend={0}
            dispersion={0}
            squeeze={0.12}
            focusOnClick
            captions
            captureWheel={false}
            loop={false}
            onReady={setCarouselApi}
          />
          <p className="gallery-carousel-hint">Continue rolando para ver as fotos · o carrossel termina na última</p>
        </div>
      )}

      {visibleVideos.length > 0 && <div className="gallery-stage" ref={stageRef}>
        <div
          className="gallery-track"
          id="gallery-panel"
          role="tabpanel"
          aria-labelledby={`gallery-tab-${activeTab}`}
          ref={trackRef}
        >
          {panels.map((panel, panelIndex) => (
            <div className="gallery-panel" data-count={panel.length} key={`${activeTab}-${panelIndex}`} aria-label={`Parte ${panelIndex + 1} da galeria`}>
              <div className="gallery-panel-grid">
                {panel.map((item, itemIndex) => <MediaCard item={item} index={itemIndex} key={item.src} />)}
              </div>
              <span className="gallery-panel-index">{String(panelIndex + 1).padStart(2, "0")} <i>/</i> {String(panels.length).padStart(2, "0")}</span>
            </div>
          ))}
        </div>
      </div>}
    </section>
  );
}
