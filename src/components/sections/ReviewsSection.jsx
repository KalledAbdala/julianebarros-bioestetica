import SectionEyebrow from "../ui/SectionEyebrow.jsx";

export default function ReviewsSection({ content }) {
  return (
    <section className="reviews-section section-pad" id="avaliacoes" aria-labelledby="reviews-title">
      <div className="reviews-heading" data-reveal>
        <div>
          <SectionEyebrow number="04">Avaliações</SectionEyebrow>
          <h2 id="reviews-title">Palavras de quem já esteve aqui.</h2>
          <p>Avaliações públicas compartilhadas por clientes no Google.</p>
        </div>
        <div className="reviews-score">
          <span className="reviews-score-stars" aria-label="5 de 5 estrelas">★★★★★</span>
          <strong>{content.googleRating}</strong>
          <span>{content.googleReviewCount} avaliações no Google</span>
        </div>
      </div>
      <div className="reviews-grid">
        {content.reviews.map((review, index) => (
          <article className="review-card" data-reveal key={review.name}>
            <div className="review-card-topline">
              <span className="review-stars" aria-label="5 de 5 estrelas">★★★★★</span>
              <span className="google-wordmark" aria-label="Google">G</span>
            </div>
            <blockquote>“{review.quote}”</blockquote>
            {review.highlights && <p className="review-highlights">{review.highlights}</p>}
            <footer>
              <span className="review-avatar" aria-hidden="true">{review.name.charAt(0)}</span>
              <span className="review-author">{review.name}<small>{review.date}</small></span>
            </footer>
            <a className="review-source" href={content.googleReviews} target="_blank" rel="noreferrer">Google · ver avaliações ↗</a>
            <span className="review-card-index" aria-hidden="true">0{index + 1}</span>
          </article>
        ))}
      </div>
      <a className="reviews-all-link" href={content.googleReviews} target="_blank" rel="noreferrer">
        Ver todas as avaliações no Google <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
