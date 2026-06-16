

import "../styles/TrustVerification.css";
import {
  FaShieldAlt,
  FaCheckCircle,
  FaLock,
  FaHandshake,
} from "react-icons/fa";

const trustItems = [
  {
    icon: <FaShieldAlt />,
    title: "Identity Verification",
    description:
      "Every property owner undergoes identity verification before approval.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Property Quality Check",
    description:
      "Properties are reviewed to maintain high quality standards.",
  },
  {
    icon: <FaLock />,
    title: "Secure Data Protection",
    description:
      "Your documents and personal information remain safe and encrypted.",
  },
  {
    icon: <FaHandshake />,
    title: "Dedicated Support",
    description:
      "Our support team assists you throughout onboarding and listing.",
  },
];

const TrustVerification = () => {
  return (
    <section className="trust-section" id="trust">
      <div className="container">
        <div className="trust-wrapper">
          {/* Image */}
          <div className="trust-image">
            <img
              src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1000"
              alt="Trust Verification"
            />
          </div>

          {/* Content */}
          <div className="trust-content">
            <span className="trust-badge">
              Trust & Verification
            </span>

            <h2>
              Trusted & Verified Partner Network
            </h2>

            <p>
              Every property listed on StayNest goes through
              a verification process to ensure quality,
              security, and trust for both owners and guests.
            </p>

            <div className="trust-grid">
              {trustItems.map((item, index) => (
                <div className="trust-card" key={index}>
                  <div className="trust-icon">
                    {item.icon}
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="trust-btn">
              Become A Verified Partner
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustVerification;
