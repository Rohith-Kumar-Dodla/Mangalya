import "./Services.css";

const services = [
  {
    icon: "🏛️",
    title: "Wedding Venues",
    desc: "Find luxury banquet halls, resorts and destination venues."
  },
  {
    icon: "📸",
    title: "Photography",
    desc: "Capture every special moment with professional photographers."
  },
  {
    icon: "🎨",
    title: "Decorations",
    desc: "Beautiful floral decorations and stage designs."
  },
  {
    icon: "🍽️",
    title: "Catering",
    desc: "Delicious menus prepared by trusted catering partners."
  },
  {
    icon: "🎵",
    title: "Entertainment",
    desc: "Live music, DJs and performances for every celebration."
  },
  {
    icon: "💄",
    title: "Makeup & Styling",
    desc: "Professional bridal makeup and styling services."
  }
];

function Services() {
  return (
    <section className="services">
      <h2>Our Services</h2>

      <p className="service-subtitle">
        Everything you need to plan your dream wedding in one place.
      </p>

      <div className="service-grid">
        {services.map((service) => (
          <div className="service-card" key={service.title}>
            <div className="service-icon">{service.icon}</div>

            <h3>{service.title}</h3>

            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;