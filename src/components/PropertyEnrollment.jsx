import "../styles/PropertyEnrollment.css";

function PropertyEnrollment() {
  return (
    <section className="enrollment" id="enrollment">

      <div className="enrollment-image">

        <img
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"
          alt="Property Enrollment"
        />

      </div>

      <div className="enrollment-content">

        <span className="enrollment-badge">
          Quick Registration
        </span>

        <h2>
          Register Your Property
          <span> In Minutes</span>
        </h2>

        <p>
          Join StayNest and onboard your hotel,
          PG, hostel or apartment through our
          simple and secure verification process.
        </p>

        <div className="enrollment-points">

          <div className="point">
            ✓ Fast Property Registration
          </div>

          <div className="point">
            ✓ Secure Verification Process
          </div>

          <div className="point">
            ✓ Dedicated Vendor Support
          </div>

        </div>

        <button className="enrollment-btn">
          Start Enrollment
        </button>

      </div>

    </section>
  );
}

export default PropertyEnrollment;