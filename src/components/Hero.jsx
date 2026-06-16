import "../styles/Hero.css";
import { FaCheckCircle } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <span className="hero-badge">
          Trusted By Property Owners Across India
        </span>

        <h1>
          List Your Property On
          <span> StayNest</span>
        </h1>

        <h2>
          Grow Occupancy & Revenue Faster
        </h2>

        <p>
          Hotels, PGs, Hostels and Apartments can join
          StayNest to increase visibility, attract more
          customers and streamline property management.
        </p>

        <div className="hero-buttons">
          <button className="hero-primary">
            Enroll Property
          </button>

          <button className="hero-secondary">
            Talk To Our Team
          </button>
        </div>

        <div className="hero-stats">

          <div className="stat-card">
            <h3>500+</h3>
            <span>Partner Properties</span>
          </div>

          <div className="stat-card">
            <h3>95%</h3>
            <span>Occupancy Rate</span>
          </div>

          <div className="stat-card">
            <h3>20+</h3>
            <span>Cities</span>
          </div>

        </div>

      </div>

      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop"
          alt="Property"
        />

        <div className="floating-card card-one">
          <FaCheckCircle />
          <span>Verified Property</span>
        </div>

        <div className="floating-card card-two">
          <h4>95%</h4>
          <p>Occupancy Growth</p>
        </div>

      </div>

    </section>
  );
}

export default Hero;