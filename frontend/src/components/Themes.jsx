import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

import temple from "../assets/images/theme-temple.jpg";
import beach from "../assets/images/theme-beach.jpg";
import garden from "../assets/images/theme-garden.jpg";
import palace from "../assets/images/theme-palace.jpg";
import destination from "../assets/images/theme-destination.jpg";
import mountain from "../assets/images/theme-mountain.jpg";
import royal from "../assets/images/theme-royal.jpg";
import minimal from "../assets/images/theme-minimal.jpg";

const themes = [
  {
    name: "Temple",
    img: temple,
    desc: "Marigold, gold & timeless rituals",
  },

  {
    name: "Beach",
    img: beach,
    desc: "Ocean breeze & sunset vows",
  },

  {
    name: "Garden",
    img: garden,
    desc: "Blooms, greenery & fairy lights",
  },

  {
    name: "Palace",
    img: palace,
    desc: "Regal halls & grand chandeliers",
  },

  {
    name: "Destination",
    img: destination,
    desc: "Scenic escapes to remember",
  },

  {
    name: "Mountain",
    img: mountain,
    desc: "Opulent glamour & fine details",
  },

  {
    name: "Royal",
    img: royal,
    desc: "Majestic thrones & rich drapes",
  },

  {
    name: "Minimal",
    img: minimal,
    desc: "Refined, clean & elegant",
  },
];

export default function Themes() {
  return (
    <section
  id="themes"
  className=" scroll-mt-28 relative overflow-hidden pt-10 pb-10 bg-[#FFFDFB]"
>
      {/* Background Glow */}

      <div className="absolute left-0 top-20 w-80 h-80 rounded-full bg-pink-200/20 blur-3xl"></div>

      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-yellow-100/20 blur-3xl"></div>

      <div className="relative max-w-[1150px] mx-auto px-6">

        <SectionHeading
          title={
            <>
              Choose Your{" "}
              <span className="text-gradient">
                Wedding Theme
              </span>
            </>
          }
          subtitle="Every love story deserves its own setting. Pick your dream wedding style and let us bring it to life."
        />

<div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-x-4    gap-y-8 ">

          {themes.map((theme, index) => (

            <motion.div
              key={theme.name}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: .5,
                delay: (index % 4) * .08,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-[24px]
                shadow-lg
                cursor-pointer
              "
            >

              <img
                src={theme.img}
                alt={theme.name}
                className="
                  w-full
                  h-[260px]
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-110
                "
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-[#352330]/90 via-[#352330]/20 to-transparent"></div>

              {/* Content */}

              <div className="absolute bottom-0 left-0 right-0 p-6">

                <h3 className="text-2xl font-semibold text-white">

                  {theme.name}

                </h3>

                <p
                  className="
                    mt-2
                    text-white/80
                    text-sm
                    leading-6
                    max-h-0
                    overflow-hidden
                    opacity-0
                    transition-all
                    duration-500
                    group-hover:max-h-20
                    group-hover:opacity-100
                  "
                >
                  {theme.desc}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}