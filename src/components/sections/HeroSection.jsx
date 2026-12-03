import SectionEyebrow from "../ui/SectionEyebrow.jsx";
import TiltedCard from "../ui/TiltedCard.jsx";
import { createWhatsAppLink } from "../../utils/whatsappLink.js";
import portrait from "../../assets/photos/juliane.jpg";

export default function HeroSection({ content }) {
  return (
    <section className="hero" id="inicio">
      <div className="hero-copy">
        <SectionEyebrow>{content.specialty} · {content.location}</SectionEyebrow>
        <p className="hero-intro">{content.credentials}</p>
        <h1>Cuidado estético com <em>técnica e intenção.</em></h1>
        <p className="hero-description">Conheça a atuação da Dra. Juliane Barros, os procedimentos apresentados em seu perfil e encontre os canais para conversar diretamente com ela.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#atendimentos">Conheça os procedimentos <span aria-hidden="true">↓</span></a>
          <a className="text-link" href={createWhatsAppLink(content.whatsappNumber, "Olá, Dra. Juliane! Vi sua prévia de site e gostaria de saber mais sobre os atendimentos.")} target="_blank" rel="noreferrer">Agendar pelo WhatsApp <span aria-hidden="true">↗</span></a>
        </div>
        <p className="hero-note"><span aria-hidden="true">✳</span> {content.focus}</p>
      </div>
      <div className="hero-visual">
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-photo media-hero-photo">
          <TiltedCard
            imageSrc={portrait}
            altText="Retrato da Dra. Juliane Barros"
            containerWidth="100%"
            containerHeight="100%"
            imageWidth="100%"
            imageHeight="100%"
            rotateAmplitude={9}
            scaleOnHover={1.035}
            perspective={1000}
            smoothness={0.82}
            glare={0.24}
            shadow={0.42}
            parallax={0.55}
            radius="inherit"
            showTooltip={false}
            floating={false}
            gyroscope={false}
            intro={false}
          />
        </div>
        <div className="hero-sticker"><span>J</span><small>Bioestética<br />com cuidado</small></div>
        <p className="hero-caption">Dra. Juliane Barros · Biomédica Esteta</p>
      </div>
    </section>
  );
}
