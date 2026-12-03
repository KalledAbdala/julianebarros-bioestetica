export default function SiteFooter({ content }) {
  return (
    <footer className="site-footer">
      <a className="brand brand-footer" href="#inicio">
        <span className="brand-monogram" aria-hidden="true">J</span>
        <span className="brand-name">{content.brandName}<small>{content.specialty}</small></span>
      </a>
      <p>{content.location} · {content.phone}</p>
      <a className="footer-instagram" href={content.instagram} target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a>
      <small className="footer-note">Prévia inicial · informações e imagens a confirmar.</small>
    </footer>
  );
}
