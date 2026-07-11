import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-logo">
          <h1>Mangalya</h1>
          <p>
            Creating beautiful wedding moments with trusted venues,
            services, and celebrations.
          </p>
        </div>


        <div className="footer-section">
          <h3>Explore</h3>
          <ul>
            <li>Home</li>
            <li>Wedding Venues</li>
            <li>Services</li>
            <li>Gallery</li>
            <li>FAQ</li>
          </ul>
        </div>


        <div className="footer-section">
          <h3>Wedding Services</h3>
          <ul>
            <li>Photography</li>
            <li>Decoration</li>
            <li>Catering</li>
            <li>Makeup Artists</li>
            <li>Entertainment</li>
          </ul>
        </div>


        <div className="footer-section">
          <h3>Contact</h3>
          <p>📧 info@mangalya.com</p>
          <p>📞 +91 9876543210</p>
          <p>📍 India</p>

          <div className="social">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>YouTube</span>
          </div>
        </div>

      </div>


      <div className="footer-bottom">
        <p>
          © 2026 Mangalya. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;