export default function MediaPlaceholder({ label, variant = "portrait", className = "" }) {
  return (
    <div className={`media-placeholder media-${variant} ${className}`} role="img" aria-label={`${label}: imagem a adicionar`}>
      <span className="placeholder-symbol" aria-hidden="true">✳</span>
      <span className="placeholder-copy">{label}<small>Imagem será adicionada</small></span>
    </div>
  );
}
