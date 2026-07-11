import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import "./../styles/VendorCategories.css";

import venues from "../assets/images/vendor-categories/venues.jpg";
import photography from "../assets/images/vendor-categories/photography-films.jpg";
import beauty from "../assets/images/vendor-categories/beauty-grooming.jpg";
import decor from "../assets/images/vendor-categories/decor-planning.jpg";
import food from "../assets/images/vendor-categories/food-beverages.jpg";
import music from "../assets/images/vendor-categories/music-entertainment.jpg";
import mehendi from "../assets/images/vendor-categories/mehendi.jpg";
import transportation from "../assets/images/vendor-categories/transportation.jpg";
import invitations from "../assets/images/vendor-categories/invitations-gifts.jpg";
import ritual from "../assets/images/vendor-categories/ritual-services.jpg";
import guest from "../assets/images/vendor-categories/guest-management.jpg";
import event from "../assets/images/vendor-categories/event-production.jpg";
import special from "../assets/images/vendor-categories/special-experiences.jpg";

import SectionHeading from "./SectionHeading";

const categories = [
  {
    title: "Venues",
    image: venues,
    vendors: "850+ Venues",
  },
  {
    title: "Photography & Films",
    image: photography,
    vendors: "420+ Vendors",
  },
  {
    title: "Beauty & Grooming",
    image: beauty,
    vendors: "300+ Artists",
  },
  {
    title: "Decor & Planning",
    image: decor,
    vendors: "500+ Decorators",
  },
  {
    title: "Food & Beverages",
    image: food,
    vendors: "600+ Caterers",
  },
  {
    title: "Music & Entertainment",
    image: music,
    vendors: "250+ Artists",
  },
  {
    title: "Mehendi",
    image: mehendi,
    vendors: "200+ Artists",
  },
  {
    title: "Transportation",
    image: transportation,
    vendors: "180+ Services",
  },
  {
    title: "Invitations & Gifts",
    image: invitations,
    vendors: "220+ Vendors",
  },
  {
    title: "Ritual Services",
    image: ritual,
    vendors: "150+ Pandits",
  },
  {
    title: "Guest Management",
    image: guest,
    vendors: "120+ Teams",
  },
  {
    title: "Event Production",
    image: event,
    vendors: "180+ Companies",
  },
  {
    title: "Special Experiences",
    image: special,
    vendors: "100+ Experiences",
  },
];

export default function VendorCategories() {
  return (
    <section
      id="vendors"
      className="vendor-section scroll-mt-28"
    >
      <div className="vendor-container">

        <SectionHeading
          title={
            <>
              Find the Perfect
              <span className="text-gradient">
                {" "}Wedding Vendors
              </span>
            </>
          }
          subtitle="Browse verified professionals across every wedding category."
        />

<Swiper
  modules={[Autoplay]}
  loop
  speed={1200}
  autoplay={{
    delay: 900,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  }}
  slidesPerView="auto"
  spaceBetween={20}
  className="vendor-swiper"
>
  {categories.map((category) => (
    <SwiperSlide key={category.title}>
      <motion.div
        whileHover={{ y: -8 }}
        className="vendor-card"
      >
        <img
          src={category.image}
          alt={category.title}
        />

        <div className="vendor-overlay">
          <div>
            <h3>{category.title}</h3>
            <p>{category.vendors}</p>
          </div>

          <span className="vendor-arrow">
            <ArrowRight size={18} />
          </span>
        </div>
      </motion.div>
    </SwiperSlide>
  ))}
</Swiper>

      </div>
    </section>
  );
}