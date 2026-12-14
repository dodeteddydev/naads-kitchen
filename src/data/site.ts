export const site = {
  name: "Naads Kitchen",
  whatsapp: "6281803687888",
  instagram: "https://www.instagram.com/naadskitchen.bali/",
  area: "Denpasar & Badung, Bali",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
