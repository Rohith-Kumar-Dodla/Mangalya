import { motion } from "framer-motion";
import { ArrowRight, Play, Star, Sparkles } from "lucide-react";

import heroImg from "../assets/images/hero.jpg";
import couple1 from "../assets/images/couple-1.jpg";
import couple2 from "../assets/images/couple-2.jpg";
import couple3 from "../assets/images/couple-3.jpg";

const avatars = [couple1, couple2, couple3];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden gradient-soft pt-28 pb-5 sm:pt-32 lg:pt-36"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-pink-200/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-yellow-100/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-300/40 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D56D98] backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-[#E6B96D]" />
            AI-Powered Wedding Planning
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] text-[#352330] sm:text-5xl lg:text-6xl">
            Plan Your Dream Wedding with{" "}
            <span className="text-gradient">Mangalya</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#6D6067]">
            From venues to vows, we bring every detail together beautifully —
            where timeless tradition meets intelligent technology.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full gradient-primary px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform duration-300 hover:-translate-y-0.5"
            >
              Plan My Wedding
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#vendors"
              className="inline-flex items-center gap-2 rounded-full border border-pink-300/40 bg-white/70 px-7 py-3.5 text-sm font-semibold text-[#6F4E5B] backdrop-blur transition-colors hover:bg-pink-50"
            >
              Explore Vendors
            </a>
          </div>
    
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <div className="flex -space-x-3">
              {avatars.map((avatar, index) => (
                <img
                  key={index}
                  src={avatar}
                  alt="Happy Couple"
                  className="h-11 w-11 rounded-full border-2 border-white object-cover shadow"
                />
              ))}
            </div>

            <div>
              <div className="flex items-center gap-1 text-[#E6B96D]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-current"
                  />
                ))}
              </div>

              <p className="text-sm font-medium text-[#6D6067]">
                Trusted by{" "}
                <span className="font-bold text-[#352330]">
                  20,000+
                </span>{" "}
                couples
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2.5rem] bg-pink-200/20 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/60 shadow-glow">
            <img
              src={heroImg}
              alt="Luxury wedding"
              className="h-[420px] w-full object-cover sm:h-[520px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#6F4E5B]/40 via-transparent to-transparent" />

            <button
              className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#D56D98] shadow-glow backdrop-blur transition-transform hover:scale-110"
            >
              <Play className="ml-1 h-6 w-6 fill-current" />
            </button>

            <div className="absolute bottom-5 left-5 rounded-2xl bg-white/85 px-4 py-3 backdrop-blur">
              <p className="font-serif text-lg italic text-[#6F4E5B]">
                Watch Our Story
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}