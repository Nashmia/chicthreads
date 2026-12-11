export type Category = "tops" | "outerwear";

export type Product = {
  id: number;
  /** catalogue number shown on the card, e.g. "01" */
  no: string;
  name: string;
  price: number;
  fabric: string;
  category: Category;
  image: string;
  description: string;
};

export const products: Product[] = [
  {
    id: 1,
    no: "01",
    name: "Classic Black Tee",
    price: 24.99,
    fabric: "Cotton",
    category: "tops",
    image: "/images/tee.jpg",
    description: "Premium cotton t-shirt with a relaxed fit. Soft, breathable, and made for everyday wear.",
  },
  {
    id: 2,
    no: "02",
    name: "Oversized Hoodie",
    price: 59.99,
    fabric: "Fleece",
    category: "tops",
    image: "/images/hoodie.jpg",
    description: "Heavyweight fleece hoodie with oversized silhouette and ultra-soft interior.",
  },
  {
    id: 3,
    no: "03",
    name: "Denim Jacket",
    price: 89.99,
    fabric: "Denim",
    category: "outerwear",
    image: "/images/denim.jpg",
    description: "Classic denim jacket with modern tailoring. Durable and effortlessly stylish.",
  },
  {
    id: 4,
    no: "04",
    name: "White Crop Top",
    price: 29.99,
    fabric: "Jersey",
    category: "tops",
    image: "/images/crop.jpg",
    description: "Minimal crop top made with stretch cotton for comfort and style.",
  },
  {
    id: 5,
    no: "05",
    name: "Puffer Vest",
    price: 74.99,
    fabric: "Nylon",
    category: "outerwear",
    image: "/images/vest.jpg",
    description: "Lightweight insulated vest perfect for layering during colder seasons.",
  },
  {
    id: 6,
    no: "06",
    name: "Polo Shirt",
    price: 44.99,
    fabric: "Piqué",
    category: "tops",
    image: "/images/polo.jpg",
    description: "Smart-casual polo shirt with structured collar and breathable fabric.",
  },
  {
    id: 7,
    no: "07",
    name: "Bomber Jacket",
    price: 99.99,
    fabric: "Nylon",
    category: "outerwear",
    image: "/images/bomber.jpg",
    description: "Modern bomber jacket with sleek silhouette and premium finish.",
  },
  {
    id: 8,
    no: "08",
    name: "Essential Beige Tee",
    price: 22.99,
    fabric: "Cotton",
    category: "tops",
    image: "/images/beige.jpg",
    description: "Neutral-toned everyday tee designed for layering and versatility.",
  },
];

export function getProductById(id: number | string): Product | undefined {
  return products.find((p) => p.id === Number(id));
}

export const formatPrice = (price: number) => `$${price.toFixed(2)}`;
