

import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import "../styles/FAQ.css";

const faqData = [
  {
    question: "How long does property verification take?",
    answer:
      "Most property verifications are completed within 24–48 hours after all required documents are submitted.",
  },
  {
    question: "Can I list multiple properties on StayNest?",
    answer:
      "Yes. Vendors can enroll and manage multiple hotels, PGs, hostels, or apartments from a single account.",
  },
  {
    question: "Are there any hidden registration charges?",
    answer:
      "No. StayNest follows a transparent onboarding process with clear communication regarding any applicable fees.",
  },
  {
    question: "What documents are required for enrollment?",
    answer:
      "Typically, ID proof, property ownership documents, property details, and bank account information are required.",
  },
  {
    question: "Will I receive support after enrollment?",
    answer:
      "Absolutely. Our onboarding team assists you throughout the listing and verification process.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="faq-header">
          <span className="faq-badge">Frequently Asked Questions</span>

          <h2>Everything Vendors Need To Know</h2>

          <p>
            Find answers to common questions about property enrollment,
            verification, onboarding, and support.
          </p>
        </div>

        <div className="faq-container">
          {faqData.map((faq, index) => (
            <div
              className={`faq-card ${
                activeIndex === index ? "active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>

                {activeIndex === index ? (
                  <FaMinus />
                ) : (
                  <FaPlus />
                )}
              </button>

              <div
                className={`faq-answer ${
                  activeIndex === index ? "show" : ""
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

