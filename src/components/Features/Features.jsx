import "./FeaturedVenues.css";

const venues = [
  {
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800",
    name: "Royal Palace",
    location: "Hyderabad",
    price: "Starts from ₹2,50,000",
    rating: "⭐ 4.9"
  },
  {
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800",
    name: "Grand Convention",
    location: "Bengaluru",
    price: "Starts from ₹1,80,000",
    rating: "⭐ 4.8"
  },
  {
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800",
    name: "Lake View Resort",
    location: "Goa",
    price: "Starts from ₹3,20,000",
    rating: "⭐ 4.9"
  }
];

function FeaturedVenues() {
  return (
    <section className="venues">
      <h2>Featured Venues</h2>

      <p className="venue-subtitle">
        Discover beautiful venues for your perfect wedding.
      </p>

      <div className="venue-grid">
        {venues.map((venue) => (
          <div className="venue-card" key={venue.name}>
            <img src={venue.image} alt={venue.name} />

            <div className="venue-content">
              <h3>{venue.name}</h3>
              <p>{venue.location}</p>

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

export default FeaturedVenues;