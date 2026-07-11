import "./WeddingTypes.css";

const weddings = [
  {
    icon: "🕉",
    title: "Hindu Wedding",
    desc: "Traditional rituals and vibrant celebrations."
  },
  {
    icon: "☪",
    title: "Muslim Wedding",
    desc: "Elegant Nikah and Walima ceremonies."
  },
  {
    icon: "✝",
    title: "Christian Wedding",
    desc: "Beautiful church weddings and receptions."
  }
];

function WeddingTypes() {
  return (
    <section className="wedding-types">
      <h2>Celebrate Every Tradition</h2>

      <p className="section-subtitle">
        Choose your wedding tradition and discover the best venues,
        photographers, decorators, caterers, and planners.
      </p>

      <div className="types-grid">
        {weddings.map((item) => (
          <div className="type-card" key={item.title}>
            <div className="type-icon">{item.icon}</div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>

            <button className="explore-btn">
              Explore →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WeddingTypes;