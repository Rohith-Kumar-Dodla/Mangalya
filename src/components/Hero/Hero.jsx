import "./Hero.css";
import hero from "../../assets/Images/hero.jpg";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-badge">
          ✨ Trusted Wedding Planning Platform
        </span>

        <h1>
          Plan Your Dream <br />
          Wedding <span>Beautifully.</span>
        </h1>

        <p>
          Discover premium venues, trusted vendors,
          photographers, decorators, caterers, and everything
          you need to plan your perfect wedding—all in one place.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">
            Start Planning
          </button>

          <button className="btn-secondary">
            Explore Venues
          </button>
        </div>

        <div className="hero-stats">

          <div>
            <h3>10,000+</h3>
            <p>Happy Couples</p>
          </div>

          <div>
            <h3>5,000+</h3>
            <p>Verified Vendors</p>
          </div>

          <div>
            <h3>4.9★</h3>
            <p>Customer Rating</p>
          </div>

        </div>

      </div>

      <div className="hero-image">
        <img src={hero} alt="Wedding" />
      </div>

    </section>
  );
}

export default Hero;