import { business, cta } from "./content";
export const waLink = (text = cta.prefill) =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`;
