import { motion } from "framer-motion";
import {
  UserPlus,
  Scale,
  CalendarHeart,
  PartyPopper,
} from "lucide-react";

import SectionHeading from "./SectionHeading";

const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
    desc: "Create your account and tell us about your dream wedding.",
  },
  {
    icon: Scale,
    title: "Compare Vendors",
    desc: "Browse trusted vendors, compare services, pricing and reviews.",
  },
  {
    icon: CalendarHeart,
    title: "Book & Plan",
    desc: "Book your favorites and organize every wedding detail with ease.",
  },
  {
    icon: PartyPopper,
    title: "Celebrate",
    desc: "Relax and enjoy your special day while everything comes together beautifully.",
  },
];

export default function HowItWorks() {
  return (
    <section
  id="how"
  className="scroll-mt-28 relative pt-10 pb-10 bg-[#FCF8FA]"
>
      {/* Background Glow */}

      <div className="absolute left-0 top-0 w-80 h-80 rounded-full bg-pink-200/20 blur-3xl"></div>

      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-yellow-100/20 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6">

        <SectionHeading
          title={
            <>
              Your Wedding in{" "}
              <span className="text-gradient">
                Four Simple Steps
              </span>
            </>
          }
          subtitle="A calm, guided journey from your first idea to the final celebration."
        />

        <div className="relative mt-12 grid md:grid-cols-4 gap-10">

          {/* Timeline */}

          {/* Elegant dotted connector */}

          <div
  className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[2px]"
  style={{
    backgroundImage:
      "radial-gradient(circle,#ef9dbd 1.5px,transparent 1.5px)",
    backgroundSize: "14px 2px",
    backgroundRepeat: "repeat-x",
  }}
></div>

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (

              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -6 }}
                className="relative flex flex-col items-center text-center"
              >

                {/* Icon */}

                <div
  className="
    w-[88px]
    h-[88px]
    md:w-16
    md:h-16
    rounded-full
    gradient-primary
    shadow-glow
    flex
    items-center
    justify-center
    text-white
    transition-all
    duration-300
    hover:scale-110
  "
>
  <Icon size={28  } />
</div>

                <h3
                  className="
                  mt-4
                  text-[22px]
                  font-semibold
                  text-[#352330]
                  transition-colors
                  duration-300
                  hover:text-[#D56D98]
                "
                >
                  {step.title}
                </h3>

                <p
                  className="
                  mt-3
                  max-w-[250px]
                  text-[16px]
                  leading-7
                  text-[#6D6067]
                "
                >
                  {step.desc}
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}