import {
  Send,
  MapPin,
  Mail,
  Phone,
  Heart,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

import logo from "../assets/logo/logo.png";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Vendors", href: "#vendors" },
  { name: "How It Works", href: "#how" },
  { name: "Themes", href: "#themes" },
  { name: "Testimonials", href: "#testimonials" },
];
const services = [
  "Venues",
  "Catering",
  "Photography",
  "Decoration",
  "Beauty & Makeup",
  "Invitations",
];

const socials = [
  {
    icon: FaInstagram,
    link: "#",
  },
  {
    icon: FaFacebookF,
    link: "#",
  },
  {
    icon: FaTwitter,
    link: "#",
  },
  {
    icon: FaYoutube,
    link: "#",
  },
];

export default function Footer() {
  return (
    <footer
  id="contact"
  className="relative overflow-hidden border-t border-pink-100 bg-[#FFF8F9]"
>

      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-pink-200/20 blur-3xl"></div>
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-yellow-100/20 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 py-14">

        <div className="grid gap-10 lg:grid-cols-5">

          {/* Brand */}

          <div className="lg:col-span-2">

            <img
              src={logo}
              alt="Mangalya"
              className="h-20 w-auto"
            />

            <p className="mt-2 text-sm uppercase tracking-[0.25em] text-[#D56D98]">
              Tradition Meets Technology
            </p>

            <p className="mt-7 max-w-md leading-8 text-[#6D6067]">
              India's AI-powered wedding planning platform to discover trusted
              vendors, manage your budget, organize guests and create
              unforgettable celebrations—all in one elegant place.
            </p>

            {/* Social */}

            <div className="mt-8 flex gap-4">

              {socials.map((social, index) => {

                const Icon = social.icon;

                return (

                  <a
                    key={index}
                    href={social.link}
                    className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-pink-200
                    text-[#D56D98]
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:bg-[#D56D98]
                    hover:text-white
                  "
                  >
                    <Icon size={18} />
                  </a>

                );
              })}
            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold text-[#352330]">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-3">

              {quickLinks.map((item) => (

                <li key={item.name}>

                  <a
                    href={item.href}
                    className="
                    text-[#6D6067]
                    transition-all
                    duration-300
                    hover:translate-x-1
                    hover:text-[#D56D98]
                  "
                  >
                    {item.name}
                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-xl font-semibold text-[#352330]">
              Services
            </h3>

            <ul className="mt-6 space-y-3">

              {services.map((item) => (

                <li key={item}>

                  <a
                    href="#services"
                    className="
                    text-[#6D6067]
                    transition-all
                    duration-300
                    hover:translate-x-1
                    hover:text-[#D56D98]
                  "
                  >
                    {item}
                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Newsletter */}

          <div>

            <h3 className="text-xl font-semibold text-[#352330]">
              Stay Connected
            </h3>

            <p className="mt-5 leading-7 text-[#6D6067]">
              Get wedding inspiration, planning tips and exclusive offers
              delivered straight to your inbox.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="
              mt-7
              flex
              w-full
              max-w-[320px]
              items-center
              rounded-full
              border
              border-pink-200
              bg-white
              p-2
            "
            >

              <input
                type="email"
                placeholder="Enter your email"
                className="
                flex-1
                bg-transparent
                px-4
                text-sm
                outline-none
              "
              />

              <button
                className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                gradient-primary
                text-white
                transition-all
                duration-300
                hover:scale-110
              "
              >
                <Send size={18} />
              </button>

            </form>

            {/* Contact */}

            <div className="mt-8 space-y-4">

              <a
                href="mailto:hello@mangalya.com"
                className="flex items-center gap-3 text-[#6D6067] hover:text-[#D56D98]"
              >
                <Mail size={18} className="text-[#D56D98]" />
                hello@mangalya.com
              </a>

              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 text-[#6D6067] hover:text-[#D56D98]"
              >
                <Phone size={18} className="text-[#D56D98]" />
                +91 98765 43210
              </a>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-[#6D6067] hover:text-[#D56D98]"
              >
                <MapPin size={18} className="text-[#D56D98]" />
                Hyderabad, India
              </a>

            </div>

          </div>

        </div>
        <div className="mt-14 border-t border-pink-100 pt-8">

<div className="flex flex-col items-center justify-between gap-4 md:flex-row">

  <p className="text-sm text-[#6D6067]">
    © {new Date().getFullYear()} Mangalya. All Rights Reserved.
  </p>

  <div className="flex gap-6 text-sm">

    <a
      href="#"
      className="text-[#6D6067] transition hover:text-[#D56D98]"
    >
      Privacy Policy
    </a>

    <a
      href="#"
      className="text-[#6D6067] transition hover:text-[#D56D98]"
    >
      Terms & Conditions
    </a>

    <a
      href="#contact"
      className="text-[#6D6067] transition hover:text-[#D56D98]"
    >
      Contact
    </a>

  </div>

  <p className="flex items-center gap-2 text-sm text-[#6D6067]">

    Made with

    <Heart
      size={16}
      className="fill-[#D56D98] text-[#D56D98]"
    />

    in India

  </p>

</div>

</div>

</div>

</footer>
);
}