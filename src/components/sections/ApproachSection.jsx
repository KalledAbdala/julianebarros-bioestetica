import SectionEyebrow from "../ui/SectionEyebrow.jsx";
import facialCare from "../../assets/photos/imgi_55_626537217_18077662292357552_4462411506302921925_n.jpg";

export default function ApproachSection({ content }) {
  return (
    <section className="approach-section section-pad" id="proposta">
      <div className="approach-photo" data-reveal>
        <div className="about-photo">
          <img src={facialCare} alt="Atendimento de cuidado facial realizado na clínica" loading="lazy" />
        </div>
        <span className="image-caption">Um pouco do universo da {content.name}</span>
      </div>
      <div className="approach-copy" data-reveal>
        <SectionEyebrow number="01">Sobre a profissional</SectionEyebrow>
        <h2>Ciência e cuidado em cada <em>detalhe.</em></h2>
        <p>{content.credentials}. {content.focus}. {content.education}</p>
        <ul className="professional-facts">
          <li><span>Registro profissional</span><strong>CRBM 49623</strong></li>
          <li><span>Área de atuação</span><strong>Rejuvenescimento facial</strong></li>
          <li><span>Atendimento</span><strong>{content.location}</strong></li>
        </ul>
        <a className="text-link" href="#contato">Converse com a Dra. Juliane <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
