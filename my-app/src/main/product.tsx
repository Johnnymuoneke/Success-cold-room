import "tachyons/css/tachyons.min.css";
import { Link } from "react-router-dom";

import img1 from "../pngs/9.jpeg";
import img2 from "../pngs/4.jpeg";
import img3 from "../pngs/16.jpeg";
import img4 from "../pngs/4.jpeg";
import img5 from "../pngs/14.jpeg";
import img6 from "../pngs/1.jpeg";
import img7 from "../pngs/6.jpeg";
import img8 from "../pngs/7.jpeg";
import img9 from "../pngs/8.jpeg";

const Product = () => {
  const products = [
    {
      id: 1,
      image: img1,
      title: "Premium Frozen Fish",
      description:
        "Freshly preserved frozen fish with excellent quality and taste.",
    },
    {
      id: 2,
      image: img2,
      title: "Frozen Chicken",
      description:
        "High-quality frozen chicken stored under strict hygienic conditions.",
    },
    {
      id: 3,
      image: img3,
      title: "Whole Frozen Fish",
      description:
        "Nutritious and carefully preserved wholeSale fish for homes and businesses.",
    },
    {
      id: 4,
      image: img4,
      title: "Chicken Portions",
      description:
        "Convenient chicken cuts ready for restaurants and family meals.",
    },
    {
      id: 5,
      image: img5,
      title: "Bulk Supply",
      description:
        "Reliable bulk frozen food supply for retailers and wholesalers.",
    },
    {
      id: 5,
      image: img6,
      title: "Produck Packaging",
      description:
        "Product sealing ready for shipment",
    },
    {
      id: 5,
      image: img7,
      title: "Frozen Chicken",
      description:
        "Reliable bulk frozen food supply for retailers and wholesalers.",
    },
    {
      id: 5,
      image: img8,
      title: "Stock Shipment",
      description:
        "Nation-wide delivery",
    },
  ];

  return (
    <div className="bg-near-white min-vh-100">
      {/* Top Bar */}
      <div className="pa3 mw9 center">
        <Link to="/" className="link dark-blue fw6 dim">
          ← Back to Home
        </Link>
      </div>

      {/* Hero Section */}
      <section
        className="tc white pv6"
        style={{
          background:
            "linear-gradient(135deg, #0A3D62 0%, #1E88E5 100%)",
        }}
      >
        <h1 className="f1 fw7 ma0">Our Products</h1>
        <p className="f4 mt3 mw6 center lh-copy">
          Discover our range of premium frozen fish and frozen chicken,
          carefully stored to maintain freshness, quality, and nutrition.
        </p>
      </section>

      {/* Product Grid */}
      <section className="mw9 center pa4">
        <div className="flex flex-wrap justify-center">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white br4 shadow-2 ma3 overflow-hidden"
              style={{
                width: "320px",
                transition: "0.3s ease",
              }}
            >
              <img
                src={product.image}
                alt={product.title}
                style={{
                  width: "100%",
                  height: "230px",
                  objectFit: "cover",
                }}
              />

              <div className="pa4">
                <h3 className="dark-blue f4 fw6 mt0">
                  {product.title}
                </h3>

                <p className="gray lh-copy">
                  {product.description}
                </p>

                <button
                  className="mt3 bn br3 white pv2 ph3 pointer"
                  style={{
                    backgroundColor: "#1E88E5",
                  }}
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-blue white mt5">
        <div className="mw9 center flex justify-between items-center flex-wrap pa4">
          <p className="ma0">
            © {new Date().getFullYear()} Success ColdRoom Enterprises
          </p>

          <p className="ma0">
            📞 08037357181
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Product;