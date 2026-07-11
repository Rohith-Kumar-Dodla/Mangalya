import { motion } from "framer-motion";
import {
  Heart,
  BadgeCheck,
  MapPin,
  Smile,
} from "lucide-react";

const stats = [
  {
    icon: Heart,
    value: "20K+",
    label: "Happy Couples",
  },

  {
    icon: BadgeCheck,
    value: "800+",
    label: "Verified Vendors",
  },

  {
    icon: MapPin,
    value: "25+",
    label: "Cities Covered",
  },

  {
    icon: Smile,
    value: "98%",
    label: "Customer Satisfaction",
  },
];

export default function Statistics() {
  return (
    <section className="relative py-12 px-6">
      <div className="max-w-7xl mx-auto">

        <motion.div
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
          }}
          className="
            gradient-primary
            rounded-[32px]
            overflow-hidden
            shadow-glow-lg
            grid
            grid-cols-2
            md:grid-cols-4
          "
        >

          {stats.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={index}
                className="
                  flex
                  flex-col
                  items-center
                  justify-center
                  py-12
                  px-6
                  text-center
                  border-white/10
                  even:border-l
                  md:border-l
                "
              >

                <Icon
                  size={30}
                  className="text-white/90 mb-5"
                />

                <h3 className="text-4xl lg:text-5xl font-bold text-white font-['Playfair_Display']">

                  {item.value}

                </h3>

                <p className="mt-3 text-white/80">

                  {item.label}

                </p>

              </div>

            );

          })}

        </motion.div>

      </div>
    </section>
  );
}