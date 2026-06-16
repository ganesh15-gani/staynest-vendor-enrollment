
import "./RequiredDocuments.css";
import {
  FaIdCard,
  FaBuilding,
  FaHome,
  FaUniversity,
} from "react-icons/fa";

const documents = [
  {
    icon: <FaIdCard />,
    title: "ID Proof",
    description: "Aadhaar Card, PAN Card or Passport for identity verification.",
  },
  {
    icon: <FaBuilding />,
    title: "Ownership Proof",
    description: "Property ownership document or lease agreement.",
  },
  {
    icon: <FaHome />,
    title: "Property Details",
    description: "Property photos, room information and amenities list.",
  },
  {
    icon: <FaUniversity />,
    title: "Bank Details",
    description: "Bank account information for secure payouts.",
  },
];

const RequiredDocuments = () => {
  return (
    <section className="required-documents" id="documents">
      <div className="container">
        <div className="documents-wrapper">
          <div className="documents-content">
            <span className="documents-badge">
              Required Documents
            </span>

            <h2>
              Documents Needed For Property Enrollment
            </h2>

            <p>
              Keep these documents ready to ensure a smooth
              verification and onboarding process with StayNest.
            </p>

            <button className="documents-btn">
              Start Enrollment
            </button>
          </div>

          <div className="documents-image">
            <img
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000"
              alt="Required Documents"
            />
          </div>
        </div>

        <div className="documents-grid">
          {documents.map((item, index) => (
            <div className="document-card" key={index}>
              <div className="document-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RequiredDocuments;
``
