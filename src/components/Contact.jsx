
import "../styles/Contact.css";
import { FaCheckCircle } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-header">
          <span className="contact-badge">Contact Us</span>

          <h2>Partner With StayNest Today</h2>

          <p>
            Submit your property details and our onboarding
            team will connect with you shortly.
          </p>
        </div>

        <div className="contact-wrapper">

          {/* Left Side */}
          <div className="contact-image-section">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200"
              alt="Vendor Support"
            />

            <div className="floating-card">
              <div>
                <FaCheckCircle />
                <span>500+ Verified Properties</span>
              </div>

              <div>
                <FaCheckCircle />
                <span>Fast Vendor Onboarding</span>
              </div>

              <div>
                <FaCheckCircle />
                <span>Dedicated Support Team</span>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="contact-form-card">
            <h3>Enroll Your Property</h3>

            <form className="contact-form">

              <input
                type="text"
                placeholder="Full Name"
              />

              <input
                type="tel"
                placeholder="Phone Number"
              />

              <input
                type="email"
                placeholder="Email Address"
              />

              <input
                type="text"
                placeholder="Property Name"
              />

              <input
                type="text"
                placeholder="Property Type"
              />

              <input
                type="text"
                placeholder="City"
              />

              <textarea
                rows="5"
                placeholder="Tell us about your property..."
              ></textarea>

              <button type="submit">
                Enroll My Property →
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
