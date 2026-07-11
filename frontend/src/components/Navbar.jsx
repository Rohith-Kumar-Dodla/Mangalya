import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "../assets/logo/logo.png";

const links = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Vendors", href: "#vendors" },
  { label: "How It Works", href: "#how" },
  { label: "Themes", href: "#themes" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
        ? "bg-white/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
        : "bg-white/70 backdrop-blur-xl"
      }`}
    >
      <nav
        className={`
          max-w-7xl
          mx-auto
          flex
          items-center
          justify-between
          px-8
          lg:px-10
          transition-all
          duration-300
          ${scrolled ? "py-1.5" : "py-3"}
        `}
      >
        {/* Logo */}

        <a href="#home" className="flex items-center">

          <img
            src={logo}
            alt="Mangalya"
            className={`
              w-auto
              object-contain
              transition-all
              duration-300
              hover:scale-105
              ${scrolled ? "h-16" : "h-24"}
            `}
          />

        </a>

        {/* Desktop Menu */}

        <div className="hidden lg:flex items-center gap-10">

          {links.map((item) => (

            <a
              key={item.label}
              href={item.href}
              className={`
                group
                relative
                tracking-wide
                text-[#4A3B47]
                transition-all
                duration-300
                hover:text-[#D56D98]
                ${scrolled ? "text-[16px]" : "text-[17px]"}
              `}
            >
              {item.label}

              <span
                className="
                  absolute
                  left-0
                  -bottom-2
                  h-[2px]
                  w-0
                  bg-[#D56D98]
                  transition-all
                  duration-300
                  group-hover:w-full
                "
              />

            </a>

          ))}

        </div>

        {/* CTA Button */}

        <a
          href="#contact"
          className={`
            hidden
            lg:flex
            group
            items-center
            gap-2
            rounded-full
            font-semibold
            text-white
            bg-gradient-to-r
            from-[#D56D98]
            via-[#C85D88]
            to-[#B85582]
            shadow-xl
            shadow-pink-300/40
            transition-all
            duration-300
            hover:-translate-y-1
            hover:scale-105
            hover:shadow-2xl
            ${
              scrolled
                ? "px-6 py-2.5 text-[15px]"
                : "px-8 py-3.5 text-[16px]"
            }
          `}
        >
          Get Started

          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-[#4A3B47]"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

      </nav>

      {/* Mobile Menu */}

      <AnimatePresence>

        {open && (

          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-pink-100"
          >
            <div className="flex flex-col gap-5 p-6">

              {links.map((item) => (

                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-[#4A3B47] hover:text-[#D56D98] transition"
                >
                  {item.label}
                </a>

              ))}

              <a
                href="#contact"
                className="
                  mt-4
                  rounded-full
                  py-3
                  text-center
                  font-semibold
                  text-white
                  bg-gradient-to-r
                  from-[#D56D98]
                  via-[#C85D88]
                  to-[#B85582]
                "
              >
                Plan My Wedding
              </a>

            </div>
          </motion.div>

        )}

      </AnimatePresence>

    </motion.header>
  );
}