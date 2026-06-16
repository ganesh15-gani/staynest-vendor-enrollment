import "../styles/PropertyTypes.css";

const propertyTypes = [
  {
    title: "Hotels",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
    desc: "Register hotels and manage bookings efficiently with StayNest."
  },
  {
    title: "PG / Hostel",
    image:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1200&auto=format&fit=crop",
    desc: "Increase occupancy and attract more tenants effortlessly."
  },
  {
    title: "Apartments",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
    desc: "List apartments and reach verified customers faster."
  }
];

function PropertyTypes() {
  return (
    <section className="property-types" id="property-types">

      <div className="section-header">
        <span className="section-badge">
          Property Categories
        </span>

        <h2>
          Choose Your Property Type
        </h2>

        <p>
          Select the category that best matches your property
          and start onboarding with StayNest.
        </p>
      </div>

      <div className="property-grid">

        {propertyTypes.map((item, index) => (
          <div className="property-card" key={index}>

            <div className="property-image">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="property-content">
              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <button>
                Enroll Now
              </button>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default PropertyTypes;