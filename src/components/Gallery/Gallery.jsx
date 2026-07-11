import "./Gallery.css";

const galleryImages = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=800",
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800",
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800",
  "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800",
  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800",
];

function Gallery() {
  return (
    <section className="gallery">
      <h2>Wedding Gallery</h2>

      <p className="gallery-subtitle">
        Beautiful moments from weddings planned with Mangalya.
      </p>

      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <div className="gallery-card" key={index}>
            <img src={image} alt={`Wedding ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;