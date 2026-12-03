import SectionEyebrow from "../ui/SectionEyebrow.jsx";
import { createWhatsAppLink } from "../../utils/whatsappLink.js";

export default function ContactSection({ content }) {
  return (
    <section className="contact-section" id="contato">
      <div className="contact-card" data-reveal>
        <div>
          <SectionEyebrow number="05">O próximo passo</SectionEyebrow>
          <h2>Seu próximo passo pode começar com uma <em>conversa.</em></h2>
          <p>{content.address}</p>
          <a className="contact-map-link" href={content.map} target="_blank" rel="noreferrer">Abrir rota no Google Maps ↗</a>
        </div>
        <a className="button button-light" href={createWhatsAppLink(content.whatsappNumber, "Olá, Dra. Juliane! Gostaria de agendar uma avaliação.")} target="_blank" rel="noreferrer">Agendar pelo WhatsApp <span aria-hidden="true">↗</span></a>
        <small><a href={content.phoneLink}>{content.phone}</a> · <a href={content.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></small>
        <div className="contact-map" data-reveal>
          <iframe
            title={`Mapa da localização de ${content.brandName}`}
            src={content.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
