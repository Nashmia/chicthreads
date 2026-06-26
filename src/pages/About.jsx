export default function About() {
  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">About Us</h1>

        <p style={{ marginBottom: "2rem", color: "#666" }}>
          Welcome to Chic Threads! We create modern, versatile fashion pieces designed for comfort, confidence, and everyday style.
        </p>

        <div className="product-grid">
          <div className="product-card">
            <div className="product-card-content">
              <h2>John Doe</h2>
              <p>
                John is the co-founder of ShopHub and manages product sourcing
                and business strategy. He focuses on finding high-quality tech
                products for customers.
              </p>
            </div>
          </div>

          <div className="product-card">
            <div className="product-card-content">
              <h2>Jane Doe</h2>
              <p>
                Jane is the co-founder of ShopHub and leads customer experience
                and operations. She ensures every customer gets great service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}