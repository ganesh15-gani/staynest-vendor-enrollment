
import "../styles/Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-col">
          <h2 className="footer-logo">
            <span>Stay</span>Nest
          </h2>

          <p>
            Empowering property owners to grow their business
            through a seamless and trusted enrollment platform.
          </p>

          <div className="footer-socials">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#enrollment">Enrollment</a></li>
            <li><a href="#property-types">Property Types</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Vendor Support */}
        <div className="footer-col">
          <h3>Vendor Support</h3>

          <ul>
            <li>Property Verification</li>
            <li>Vendor Enrollment</li>
            <li>Partner Assistance</li>
            <li>Dedicated Support</li>
            <li>Help Center</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h3>Contact Info</h3>

          <div className="footer-contact">
            <p>
              <FaPhoneAlt />
              +91 XXXXX XXXXX
            </p>

            <p>
              <FaEnvelope />
              partners@staynest.com
            </p>

            <p>
              <FaMapMarkerAlt />
              India
            </p>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 StayNest. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
