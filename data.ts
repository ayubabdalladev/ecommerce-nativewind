export type Product = {
  id: string;
  image: string;
  title: string;
  description: string;
  price: number;
};

export type Category = {
  id: string;
  name: string;
};

export const categories: Category[] = [
  { id: "all", name: "All" },
  { id: "men", name: "Men" },
  { id: "women", name: "Women" },
  { id: "girls", name: "Girls" },
  { id: "boys", name: "Boys" },
  { id: "new", name: "New" },
];

export const products: Product[] = [
  {
    id: "1",
    image: "https://picsum.photos/seed/shoes-1/600/600",
    title: "Urban Runner Sneakers",
    description:
      "Lightweight everyday sneakers with breathable mesh and soft cushioning.",
    price: 49.99,
  },
  {
    id: "2",
    image: "https://picsum.photos/seed/watch-1/600/600",
    title: "Classic Silver Watch",
    description:
      "Minimal analog watch with stainless steel strap and water resistance.",
    price: 79.0,
  },
  {
    id: "3",
    image: "https://picsum.photos/seed/bag-1/600/600",
    title: "Travel Backpack Pro",
    description:
      "Durable backpack with laptop sleeve, side pockets, and padded shoulder straps.",
    price: 64.5,
  },
  {
    id: "4",
    image: "https://picsum.photos/seed/headphones-1/600/600",
    title: "Wireless Noise-Cancel Headphones",
    description:
      "Over-ear Bluetooth headphones with deep bass and all-day battery life.",
    price: 119.99,
  },
  {
    id: "5",
    image: "https://picsum.photos/seed/jacket-1/600/600",
    title: "Comfort Fit Denim Jacket",
    description:
      "Modern denim jacket with soft inner lining and relaxed streetwear style.",
    price: 58.75,
  },
  {
    id: "6",
    image: "https://picsum.photos/seed/lamp-1/600/600",
    title: "Nordic Desk Lamp",
    description:
      "Adjustable LED desk lamp with warm and cool light modes for workspace.",
    price: 34.25,
  },
];