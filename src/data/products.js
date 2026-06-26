const products = [
  {
    id: 1,
    name: "Classic Black T-Shirt",
    price: 24.99,
    image: "/images/black-tshirt.jpg",
    description:
      "Premium cotton t-shirt with a relaxed fit. Soft, breathable, and made for everyday wear.",
  },
  {
    id: 2,
    name: "Oversized Hoodie",
    price: 59.99,
    image: "/images/hoodie.jpg",
    description:
      "Heavyweight fleece hoodie with oversized silhouette and ultra-soft interior.",
  },
  {
    id: 3,
    name: "Denim Jacket",
    price: 89.99,
    image: "/images/denim-jacket.jpg",
    description:
      "Classic denim jacket with modern tailoring. Durable and effortlessly stylish.",
  },
  {
    id: 4,
    name: "White Crop Top",
    price: 29.99,
    image: "/images/crop-top.jpg",
    description:
      "Minimal crop top made with stretch cotton for comfort and style.",
  },
  {
    id: 5,
    name: "Puffer Vest",
    price: 74.99,
    image: "/images/vest.jpg",
    description:
      "Lightweight insulated vest perfect for layering during colder seasons.",
  },
  {
    id: 6,
    name: "Polo Shirt",
    price: 44.99,
    image: "/images/polo-shirt.jpg",
    description:
      "Smart-casual polo shirt with structured collar and breathable fabric.",
  },
  {
    id: 7,
    name: "Bomber Jacket",
    price: 99.99,
    image: "/images/bomber-jacket.jpg",
    description:
      "Modern bomber jacket with sleek silhouette and premium finish.",
  },
  {
    id: 8,
    name: "Essential Beige Tee",
    price: 22.99,
    image: "/images/beige-tee.jpg",
    description:
      "Neutral-toned everyday tee designed for layering and versatility.",
  },
];

export function getProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}