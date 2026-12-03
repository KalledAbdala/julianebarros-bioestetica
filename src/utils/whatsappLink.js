const BRAZILIAN_MOBILE_PREFIX = "55";

export function createWhatsAppLink(phone, message) {
  const digits = String(phone).replace(/\D/g, "");
  if (!digits.startsWith(BRAZILIAN_MOBILE_PREFIX) || digits.length < 12 || digits.length > 13) {
    return "https://www.instagram.com/julianebarros.bioestetica/";
  }

  const text = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${text}`;
}
