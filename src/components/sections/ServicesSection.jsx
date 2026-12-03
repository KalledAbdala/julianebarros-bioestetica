import SectionEyebrow from "../ui/SectionEyebrow.jsx";
import { createWhatsAppLink } from "../../utils/whatsappLink.js";

export default function ServicesSection({ items, content }) {
  return (
    <section className="services-section section-pad" id="atendimentos">
      <div className="section-heading" data-reveal>
        <div>
          <SectionEyebrow number="02">Procedimentos em destaque</SectionEyebrow>
          <h2>Um cuidado para cada <em>necessidade.</em></h2>
        </div>
        <p>{content.servicesIntro}</p>
      </div>
      <div className="service-list">
        {items.map((item) => (
          <article className="service-card" data-reveal key={item.number}>
            <span className="service-number">{item.number}</span>
            <div><h3>{item.title}</h3><p>{item.note}</p></div>
            <a className="service-arrow" href={createWhatsAppLink(content.whatsappNumber, item.message)} target="_blank" rel="noreferrer" aria-label={`Perguntar à Dra. Juliane sobre ${item.title}`}>↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}
