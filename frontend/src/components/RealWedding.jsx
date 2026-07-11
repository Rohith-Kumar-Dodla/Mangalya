import { motion } from "framer-motion";
import "../styles/RealWedding.css";

import wedding1 from "../assets/images/wedding1.jpg";
import wedding2 from "../assets/images/wedding2.jpg";
import wedding3 from "../assets/images/wedding3.jpg";
import wedding4 from "../assets/images/wedding4.jpg";

const weddings = [
  {
    image: wedding1,
    theme: "Royal Palace Wedding",
    couple: "Aarav & Ananya",
    location: "Hyderabad",
    guests: "450 Guests",
    budget: "₹18 Lakhs",
    description:
      "A luxurious palace wedding filled with timeless traditions, royal décor and unforgettable celebrations.",
  },

  {
    image: wedding2,
    theme: "Beach Wedding",
    couple: "Rahul & Sneha",
    location: "Goa",
    guests: "300 Guests",
    budget: "₹14 Lakhs",
    description:
      "A romantic sunset ceremony overlooking the sea with elegant tropical decorations.",
  },

  {
    image: wedding3,
    theme: "Traditional Wedding",
    couple: "Kiran & Niharika",
    location: "Visakhapatnam",
    guests: "600 Guests",
    budget: "₹20 Lakhs",
    description:
      "A beautiful Telugu wedding celebrating rituals, family traditions and vibrant festivities.",
  },

  {
    image: wedding4,
    theme: "Garden Wedding",
    couple: "Arjun & Meera",
    location: "Bangalore",
    guests: "350 Guests",
    budget: "₹16 Lakhs",
    description:
      "An intimate outdoor celebration surrounded by flowers, greenery and fairy lights.",
  },
];

export default function RealWeddings() {
  return (
    <section
      className="real-weddings"
      id="real-weddings"
    >
      <div className="real-heading">

        <p className="eyebrow">
          REAL WEDDINGS
        </p>

        <h2>
          Love Stories Celebrated
          <span> with Mangalya</span>
        </h2>

        <p>
          Discover beautiful weddings planned through Mangalya
          and get inspired for your own special day.
        </p>

      </div>

      <div className="container">

        {weddings.map((item, index) => (

          <motion.div
            key={index}
            className="item-container"
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.12,
            }}
          >

            <div className="img-container">

              <img
                src={item.image}
                alt={item.couple}
              />

            </div>

            <div className="body-container">

              <div className="overlay"></div>

              <button className="action">
                View Story
              </button>
              <div className="event-info">

{/* Always Visible */}

<p className="theme">
  {item.theme}
</p>

<div className="separator"></div>

<h3 className="title">
  {item.couple}
</h3>

{/* Hidden Until Hover */}

<div className="additional-info">

  <p className="info">
    📍 <span>{item.location}</span>
  </p>

  <p className="info">
    👥 <span>{item.guests}</span>
  </p>

  <p className="info">
    💰 <span>{item.budget}</span>
  </p>

  <p className="description">
    {item.description}
  </p>

</div>

</div>

</div>

</motion.div>

))}

</div>

</section>
);
}