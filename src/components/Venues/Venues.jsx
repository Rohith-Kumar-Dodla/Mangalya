import "./Venues.css";

const venues = [
  {
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200",
    name: "Royal Palace",
    location: "Hyderabad",
    rating: "⭐ 4.9",
    price: "Starts from ₹2,50,000",
  },
  {
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200",
    name: "Grand Convention",
    location: "Bengaluru",
    rating: "⭐ 4.8",
    price: "Starts from ₹1,80,000",
  },
  {
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1200",
    name: "Lake View Resort",
    location: "Goa",
    rating: "⭐ 4.9",
    price: "Starts from ₹3,20,000",
  },
];

function Venues() {
  return (
    <section className="venues">
      <h2>Featured Venues</h2>

      <p className="venue-subtitle">
        Discover beautiful venues for your dream wedding.
      </p>

      <div className="venue-grid">
        {venues.map((venue) => (
          <div className="venue-card" key={venue.name}>
            <img src={venue.image} alt={venue.name} />

            <div className="venue-content">
              <h3>{venue.name}</h3>

              <p className="location">{venue.location}</p>

              <div className="venue-info">
                <span>{venue.rating}</span>
                <span>{venue.price}</span>
              </div>

              <button>View Details</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Venues;