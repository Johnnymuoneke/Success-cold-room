import { Link } from "react-router-dom";
import "tachyons/css/tachyons.min.css";

const About = () => {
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
        <h1 className="f1 fw7 ma0">About Success ColdRoom</h1>
        <p className="f4 mt3 mw6 center lh-copy">
          Delivering fresh, high-quality frozen fish and frozen chicken
          with reliable storage and exceptional customer service.
        </p>
      </section>

      {/* Main Content */}
      <section className="mw8 center pa4">
        <div className="bg-white br4 shadow-2 pa4 pa5-l">
          
          <div className="mb5">
            <h2 className="dark-blue f3 fw6">
              Who We Are
            </h2>
            <p className="gray f5 lh-copy">
              Success ColdRoom enterprises is a trusted supplier of premium frozen fish
              and frozen chicken. We are committed to providing families,
              restaurants, retailers, and businesses with quality frozen food
              products that meet the highest standards of freshness and safety.
            </p>
          </div>

          <div className="mb5">
            <h2 className="dark-blue f3 fw6">
              What We Do
            </h2>
            <p className="gray f5 lh-copy">
              We specialize in the storage and sale of frozen fish and frozen
              chicken. Our cold room facilities are designed to preserve the
              freshness, nutritional value, and quality of every product we
              supply. Whether you are buying for your home or business, we
              ensure dependable service and consistent quality.
            </p>
          </div>

          <div>
            <h2 className="dark-blue f3 fw6">
              Why Choose Us
            </h2>

            <div className="flex flex-wrap justify-between mt4">
              <div className="w-50-l w-100 mb3">
                <p className="f5 gray">✔ Premium frozen fish</p>
              </div>

              <div className="w-50-l w-100 mb3">
                <p className="f5 gray">✔ Quality frozen chicken</p>
              </div>

              <div className="w-50-l w-100 mb3">
                <p className="f5 gray">✔ Hygienic cold storage</p>
              </div>

              <div className="w-50-l w-100 mb3">
                <p className="f5 gray">✔ Affordable pricing</p>
              </div>

              <div className="w-50-l w-100 mb3">
                <p className="f5 gray">✔ Reliable supply</p>
              </div>

              <div className="w-50-l w-100 mb3">
                <p className="f5 gray">✔ Excellent customer service</p>
              </div>
            </div>
          </div>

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

export default About;