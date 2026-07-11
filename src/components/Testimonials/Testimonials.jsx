import "./Testimonials.css";

const reviews = [
  {
    name: "Priya & Rahul",
    rating: "⭐⭐⭐⭐⭐",
    review:
      "Mangalya made our wedding planning so easy. We found the perfect venue and amazing vendors in one place.",
  },
  {
    name: "Ayesha & Imran",
    rating: "⭐⭐⭐⭐⭐",
    review:
      "Everything was well organized. Booking decorators and photographers was quick and stress-free.",
  },
  {
    name: "John & Maria",
    rating: "⭐⭐⭐⭐⭐",
    review:
      "A beautiful experience! The platform helped us plan our dream wedding within our budget.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>What Our Couples Say</h2>

      <p className="testimonial-subtitle">
        Thousands of happy couples trust Mangalya to make their wedding unforgettable.
      </p>

      <div className="testimonial-grid">
        {reviews.map((review) => (
          <div className="testimonial-card" key={review.name}>
            <div className="stars">{review.rating}</div>

            <p className="review">"{review.review}"</p>

            <h3>{review.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;