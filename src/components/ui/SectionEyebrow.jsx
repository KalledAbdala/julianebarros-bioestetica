export default function SectionEyebrow({ children, number }) {
  return (
    <p className="section-eyebrow">
      {number && <span>{number}</span>}
      {children}
    </p>
  );
}
