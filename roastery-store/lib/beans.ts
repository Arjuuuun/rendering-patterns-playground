export type Bean = {
  slug: string;
  name: string;
  origin: string;
  price: number;
  notes: string;
};

const beans: Bean[] = [
  { slug: "sunrise", name: "Sunrise", origin: "Ethiopia", price: 18, notes: "Blueberry, jasmine, honey" },
  { slug: "hillside", name: "Hillside", origin: "Colombia", price: 17, notes: "Caramel, orange, almond" },
  { slug: "forest", name: "Forest", origin: "Guatemala", price: 17, notes: "Chocolate, apple, hazelnut" },
  { slug: "daybreak", name: "Daybreak", origin: "Kenya", price: 19, notes: "Blackcurrant, citrus, brown sugar" },
  { slug: "riverbend", name: "Riverbend", origin: "Brazil", price: 16, notes: "Cocoa, peanut, toffee" },
  { slug: "cloudline", name: "Cloudline", origin: "Costa Rica", price: 18, notes: "Peach, vanilla, milk chocolate" },
];

export function getBeans() {
  return beans;
}

export function getBean(slug: string) {
  return beans.find((bean) => bean.slug === slug);
}

// LESSON: This clock-based value changes when a page is regenerated.
export function getStock() {
  return 5 + (Math.floor(Date.now() / 10000) % 20);
}
