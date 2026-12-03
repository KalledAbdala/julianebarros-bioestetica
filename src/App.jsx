import { useRef } from "react";
import { siteContent } from "./data/siteContent.js";
import SiteHeader from "./components/layout/SiteHeader.jsx";
import SiteFooter from "./components/layout/SiteFooter.jsx";
import HeroSection from "./components/sections/HeroSection.jsx";
import ApproachSection from "./components/sections/ApproachSection.jsx";
import ServicesSection from "./components/sections/ServicesSection.jsx";
import GallerySection from "./components/sections/GallerySection.jsx";
import ContactSection from "./components/sections/ContactSection.jsx";
import ReviewsSection from "./components/sections/ReviewsSection.jsx";
import useScrollEntrance from "./hooks/useScrollEntrance.js";

export default function App() {
  const pageRef = useRef(null);
  useScrollEntrance(pageRef);

  return (
    <div ref={pageRef} className="site-shell">
      <SiteHeader content={siteContent} />
      <main>
        <HeroSection content={siteContent} />
        <ApproachSection content={siteContent} />
        <ServicesSection items={siteContent.services} content={siteContent} />
        <GallerySection />
        <ReviewsSection content={siteContent} />
        <ContactSection content={siteContent} />
      </main>
      <SiteFooter content={siteContent} />
    </div>
  );
}
