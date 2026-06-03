import { Link } from "react-router-dom";
import { useState } from "react";
import "tachyons/css/tachyons.min.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `Contact Form Submission from ${form.name}`;

    const body = `
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}

Message:
${form.message}
`;

    window.location.href = `mailto:successcoldroomenterprises@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="bg-near-white min-vh-100">
      {/* Top Bar */}
      <div className="pa3 mw9 center">
        <Link to="/" className="link dark-blue fw6 dim">
          ← Back to Home
        </Link>
      </div>

      {/* Hero */}
      <section
        className="tc white pv6"
        style={{
          background:
            "linear-gradient(135deg, #0A3D62 0%, #1E88E5 100%)",
        }}
      >
        <h1 className="f1 fw7 ma0">Contact Us</h1>

        <p className="f4 mt3 mw6 center lh-copy">
          Have questions about our frozen fish or frozen chicken?
          Get in touch and we'll be happy to assist you.
        </p>
      </section>

      {/* Contact Section */}
      <section className="mw9 center pa4">
        <div className="flex flex-wrap justify-center">
          {/* Contact Details */}
          <div
            className="bg-white br4 shadow-2 pa4 ma3"
            style={{
              flex: "1",
              minWidth: "320px",
              maxWidth: "450px",
            }}
          >
            <h2 className="dark-blue f3 fw6 mt0">
              Get In Touch
            </h2>

            <div className="mt4">
              <h3 className="dark-blue f5 mb2">📞 Phone</h3>
              <p className="gray f5">08037357181</p>
            </div>

            <div className="mt4">
              <h3 className="dark-blue f5 mb2">📧 Email</h3>
              <p className="gray f5">
                successcoldroomenterprises@gmail.com
              </p>
            </div>

            <div className="mt4">
              <h3 className="dark-blue f5 mb2">📍 Location</h3>
              <p className="gray f5">4 Amaesi street Abakpa Nike Enugu</p>
            </div>

            <div className="mt4">
              <h3 className="dark-blue f5 mb2">
                🕒 Business Hours
              </h3>
              <p className="gray f5">
                Monday – Saturday
                <br />
                7:30 AM – 6:30 PM
              </p>
            </div>
          </div>

          {/* Form */}
          <div
            className="bg-white br4 shadow-2 pa4 ma3"
            style={{
              flex: "1",
              minWidth: "320px",
              maxWidth: "600px",
            }}
          >
            <h2 className="dark-blue f3 fw6 mt0">
              Send a Message
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="mb3">
                <label className="db mb2 fw6">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="input-reset ba b--black-20 br2 pa3 w-100"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="mb3">
                <label className="db mb2 fw6">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="input-reset ba b--black-20 br2 pa3 w-100"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb3">
                <label className="db mb2 fw6">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="input-reset ba b--black-20 br2 pa3 w-100"
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="mb3">
                <label className="db mb2 fw6">
                  Message
                </label>

                <textarea
                  rows="6"
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="input-reset ba b--black-20 br2 pa3 w-100"
                  placeholder="Write your message..."
                />
              </div>

              <button
                type="submit"
                className="bn br3 white pv3 ph4 pointer fw6 dim"
                style={{
                  backgroundColor: "#1E88E5",
                }}
              >
                Send Message
              </button>
            </form>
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

export default Contact; 