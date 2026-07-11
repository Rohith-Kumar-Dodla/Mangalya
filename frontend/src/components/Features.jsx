import {
  ShieldCheck,
  IndianRupee,
  Headphones,
  CalendarDays,
  BrainCircuit,
  LockKeyhole,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Vendors",
    subtitle: "Trusted & Reviewed",
  },
  {
    icon: IndianRupee,
    title: "Budget Planner",
    subtitle: "Track Every Expense",
  },
  {
    icon: CalendarDays,
    title: "Smart Timeline",
    subtitle: "Stay On Schedule",
  },
  {
    icon: BrainCircuit,
    title: "AI Planner",
    subtitle: "Personalized Suggestions",
  },
  {
    icon: LockKeyhole,
    title: "Secure Booking",
    subtitle: "Safe & Reliable",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    subtitle: "Always Here To Help",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-[#FCF8FA] py-12 scroll-mt-40"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div  
          className="
            bg-white
            rounded-full
            shadow-xl
            border
            border-pink-100
            overflow-hidden
          "
        >

          <div className="grid grid-cols-2 lg:grid-cols-6">

            {features.map((item, index) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.title}
                  className={`
                    flex
                    items-center
                    gap-4
                    px-8
                    py-7
                    transition-all
                    duration-300
                    hover:bg-pink-50
                    ${index !== features.length - 1
                      ? "lg:border-r border-pink-100"
                      : ""}
                  `}
                >

                  <div
                    className="
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-full
                      bg-pink-50
                      text-[#D56D98]
                      transition-all
                      duration-300
                      group-hover:bg-[#D56D98]
                    "
                  >
                    <Icon size={28} />
                  </div>

                  <div>

                    <h3 className="font-semibold text-[#352330] text-[17px]">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#6D6067] mt-1">
                      {item.subtitle}
                    </p>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

      </div>
    </section>
  );
}