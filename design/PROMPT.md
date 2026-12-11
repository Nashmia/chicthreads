# Paste this into Claude Code (run it from inside this folder)

This folder holds a finished static design for my clothing brand "Chic Threads": `index.html` plus product and hero photos in `images/`. Open `index.html` to see it.

Rebuild it as a Next.js (App Router) + TypeScript + Tailwind CSS site, matching the design exactly:

- Same look: 2px black borders, safety orange #FF5B1F accent, ink #0E0E0C, paper #EDEBE6. Fonts: Anton (headlines), Space Mono (labels and buttons), Inter (body), loaded with next/font/google.
- Split it into components: Ticker, Navbar, Hero, InfoRow, ProofStrip, Manifesto, ProductGrid + ProductCard, Reviews, Footer.
- Keep the products in a typed `products.ts` array (no, name, price, fabric, image). Use next/image.
- Make the cart work in client state: "Add to cart" increments the count in the navbar. Make the filter buttons (All / Tops / Outerwear) filter the grid.
- Keep it responsive. Grids should drop to one column on phones, and the nav should wrap.
- Leave every [PLACEHOLDER] text exactly as it is. I'll fill those in with real numbers and reviews.
