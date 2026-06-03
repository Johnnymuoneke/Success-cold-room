import "tachyons/css/tachyons.min.css";
import bgImage from "../pngs/INDEX.jpg";
import { Link, useNavigate } from "react-router-dom";
import HomeComp1 from "../homeComp/homeComp1";
import HomeComp2 from "../homeComp/homeComp2";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-near-white">
      {/* NAVBAR */}
      <nav className="bg-white shadow-1 fixed w-100 top-0 z-999">
        <div className="mw9 center flex justify-between items-center ph4 pv3">
          <h1 className="ma0 dark-blue fw7 f3">
            Success ColdRoom EnterPrises
          </h1>

          <div className="dn db-l">
            <Link className="link dark-gray mh4 fw5 dim" to="/">
              Home
            </Link>

            <Link className="link dark-gray mh4 fw5 dim" to="/product">
              Products
            </Link>

            <Link className="link dark-gray mh4 fw5 dim" to="/about">
              About
            </Link>

            <Link className="link dark-gray mh4 fw5 dim" to="/contact">
              Contact
            </Link>
          </div>

          <button
            onClick={() => alert("Call us: 08037357181")}
            className="bn white bg-blue pv2 ph4 br-pill fw6 dim pointer"
          >
            Call Us
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section
        className="flex items-center justify-center tc white"
        style={{
          minHeight: "85vh",
          marginTop: "72px",
          backgroundImage: `
            linear-gradient(
              rgba(0,0,0,0.65),
              rgba(0,0,0,0.65)
            ),
            url(${bgImage})
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          className="pa4 pa5-l br4"
          style={{
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(8px)",
            maxWidth: "900px",
          }}
        >
          <p className="tracked ttu f6 mb3 light-gray">
            Trusted Frozen Food Supplier
          </p>

          <h1
            className="fw7 lh-title ma0"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
            }}
          >
            Premium Frozen Fish
            <br />
            & Frozen Chicken
          </h1>

          <p className="f4-l f5 lh-copy mt4 mw7 center">
            We provide premium frozen fish and chicken,
            carefully preserved in hygienic cold storage
            facilities to ensure freshness, quality, and
            nutritional value for homes, restaurants,
            hotels, and businesses.
          </p>

          <div className="mt4 flex flex-column flex-row-l justify-center">
            <button
              onClick={() => navigate("/product")}
              className="bn bg-blue white pv3 ph4 br3 fw6 pointer grow mr3-l mb3 mb0-l"
            >
              View Products
            </button>

            <button
              onClick={() => navigate("/contact")}
              className="ba b--white bg-transparent white pv3 ph4 br3 fw6 pointer grow"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white pv5">
        <div className="mw9 center tc">
          <h2 className="dark-blue f2 fw7">
            Why Choose Success Cold Room?
          </h2>

          <p className="gray f4 mw7 center">
            We are committed to delivering quality frozen
            products with excellent customer service.
          </p>

          <div className="flex flex-wrap justify-center mt5">
            <div className="w-30-l w-100 pa3">
              <div className="bg-near-white br4 pa4 shadow-1 h-100">
                <h3 className="dark-blue">
                  ❄️ Fresh Storage
                </h3>

                <p className="gray">
                  Modern cold storage facilities that keep
                  products fresh and safe.
                </p>
              </div>
            </div>

            <div className="w-30-l w-100 pa3">
              <div className="bg-near-white br4 pa4 shadow-1 h-100">
                <h3 className="dark-blue">
                  🐟 Premium Quality
                </h3>

                <p className="gray">
                  Carefully selected frozen fish and
                  chicken products.
                </p>
              </div>
            </div>

            <div className="w-30-l w-100 pa3">
              <div className="bg-near-white br4 pa4 shadow-1 h-100">
                <h3 className="dark-blue">
                  🚚 Reliable Supply
                </h3>

                <p className="gray">
                  Consistent availability for homes,
                  retailers, and restaurants.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXISTING COMPONENTS */}
      <HomeComp1 />
      {/* <HomeComp2 /> */}

      {/* CTA */}
      <section
        className="pv6 tc white"
        style={{
          background:
            "linear-gradient(135deg,#0A3D62 0%,#1E88E5 100%)",
        }}
      >
        <div className="mw8 center">
          <h2 className="f1 fw7">
            Ready to Place an Order?
          </h2>

          <p className="f4 lh-copy">
            Contact us today for quality frozen fish and
            frozen chicken at competitive prices.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="bn bg-white dark-blue pv3 ph4 br3 fw6 pointer grow"
          >
            Get In Touch
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-dark-blue white">
        <div className="mw9 center flex flex-column flex-row-l justify-between items-center pa4">
          <p className="ma0">
            © {new Date().getFullYear()} Success ColdRoom Enterprises
          </p>

          <p className="ma0 mt3 mt0-l">
            📞 08037357181
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;