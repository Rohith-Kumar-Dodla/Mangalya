import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

import SectionHeading from "./SectionHeading";

import couple1 from "../assets/images/couple-1.jpg";
import couple2 from "../assets/images/couple-2.jpg";
import couple3 from "../assets/images/couple-3.jpg";
import couple4 from "../assets/images/couple-4.jpg";

const testimonials = [
  {
    img: couple1,
    names: "Ananya & Rohit",
    city: "Mumbai",
    text: "Mangalya made our wedding planning completely stress-free. Every vendor was verified and the experience felt premium from start to finish.",
  },
  {
    img: couple2,
    names: "Pooja & Karthik",
    city: "Bengaluru",
    text: "The AI recommendations were incredibly accurate. We saved time, money and found amazing vendors effortlessly.",
  },
  {
    img: couple3,
    names: "Sneha & Arjun",
    city: "Delhi",
    text: "Everything from venue booking to guest management was handled beautifully. It truly felt like having a personal wedding planner.",
  },
  {
    img: couple4,
    names: "Meera & Vikram",
    city: "Jaipur",
    text: "Mangalya brought our dream wedding to life. Elegant, organized and beautifully designed from beginning to end.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative pt-8 pb-20 bg-[#FCF8FA] bg-[#FCF8FA] overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-0 w-80 h-80 rounded-full bg-pink-200/20 blur-3xl"></div>

      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-yellow-100/20 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6">

      <SectionHeading
  title={
    <>
      Trusted by{" "}
      <span className="text-gradient">
        Thousands of Couples
      </span>
    </>
  }
  subtitle="Real stories from couples who trusted Mangalya to make their wedding unforgettable."
/>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {testimonials.map((item, index) => (

<motion.div
  key={item.names}
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{
    duration: 0.5,
    delay: index * 0.1,
  }}
  whileHover={{
    y: -8,
    scale: 1.02,
  }}
  className="
group
relative
flex
flex-col
justify-between
min-h-[370px]
rounded-[28px]
border
border-[#F3E1E8]
bg-white
p-7
shadow-lg
transition-all
duration-500
hover:-translate-y-2
hover:border-[#D56D98]/40
hover:shadow-[0_25px_60px_rgba(213,109,152,.18)]
"
>

  {/* Quote */}

  <div
    className="
      absolute
      top-5
      right-6
      opacity-15
    "
  >
    <Quote
      size={60}
      strokeWidth={1.6}
      className="text-[#D56D98]"
    />
  </div>

  {/* Stars */}

  <div className="flex gap-1.5">

    {[1, 2, 3, 4, 5].map((star) => (

      <Star
        key={star}
        size={17}
        className="fill-[#E6B96D] text-[#E6B96D]"
      />

    ))}

  </div>

  {/* Review */}

  <p
    className="
      mt-6
      text-[15px]
      leading-7
      text-[#4A3943]
      min-h-[150px]
    "
  >
    "{item.text}"
  </p>

  {/* Divider */}

  <div className="mt-6 h-px bg-pink-100"></div>

  {/* User */}

  <div className="mt-6 flex items-center gap-4">

    <img
      src={item.img}
      alt={item.names}
      className="
        w-14
        h-14
        rounded-full
        object-cover
        border-2
        border-pink-200
      "
    />

    <div>

      <h4
        className="
          text-[17px]
          font-semibold
          text-[#352330]
        "
      >
        {item.names}
      </h4>

      <p
        className="
          text-sm
          text-[#8A7B82]
        "
      >
        {item.city}
      </p>

    </div>

  </div>

</motion.div>


))}
        </div>

</div>

</section>
);
}