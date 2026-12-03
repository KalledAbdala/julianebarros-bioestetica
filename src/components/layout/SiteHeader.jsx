import { useState } from "react";
import { createWhatsAppLink } from "../../utils/whatsappLink.js";

export default function SiteHeader({ content }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label={`${content.name}, início`} onClick={closeMenu}>
        <span className="brand-monogram" aria-hidden="true">J</span>
        <span className="brand-name">{content.brandName}<small>{content.specialty}</small></span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span />
      </button>
      <nav id="main-navigation" className={menuOpen ? "main-navigation is-open" : "main-navigation"} aria-label="Menu principal">
        {content.navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
        ))}
        <a className="nav-contact" href={createWhatsAppLink(content.whatsappNumber, "Olá, Dra. Juliane! Gostaria de agendar uma avaliação.")} target="_blank" rel="noreferrer">Agendar pelo WhatsApp <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}
