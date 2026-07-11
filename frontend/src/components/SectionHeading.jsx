import { motion } from "framer-motion";

export default function SectionHeading({
  title,
  subtitle,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-3xl text-center"
    >
      <h2 className="text-4xl lg:text-5xl font-bold text-[#352330] leading-tight">
        {title}
      </h2>

      <p className="mt-4 text-lg text-[#6D6067] leading-8">
        {subtitle}
      </p>
    </motion.div>
  );
}