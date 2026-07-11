import "./Vendors.css";

const vendors = [
  {
    name: "Magic Moments Photography",
    category: "Photography",
    price: "₹75,000",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=500"
  },
  {
    name: "Royal Caterers",
    category: "Catering",
    price: "₹450 / Plate",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=500"
  },
  {
    name: "Dream Decorators",
    category: "Decoration",
    price: "₹80,000",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=500"
  }
];

function Vendors() {
  return (
    <section className="vendors">
      <h2>Top Wedding Vendors</h2>

      <div className="vendor-grid">
        {vendors.map((vendor, index) => (
          <div className="vendor-card" key={index}>
            <img src={vendor.image} alt={vendor.name} />

            <div className="vendor-content">
              <h3>{vendor.name}</h3>
              <p>{vendor.category}</p>
              <h4>{vendor.price}</h4>

              <button>View Profile</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Vendors;