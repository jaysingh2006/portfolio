import { motion } from "framer-motion";

export default function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
      }}
      viewport={{ once: true }}
      whileHover={{
        y: -6,
        scale: 1.03,
      }}
      className="
        rounded-xl
        border
        border-gray-700
        bg-[#030712]
        px-4
        py-3
        text-center
        transition-all
        duration-300
        hover:border-[#38BDF8]
        hover:shadow-[0_0_20px_rgba(56,189,248,.25)]
      "
    >
      <span className="text-sm font-medium text-gray-200">
        {skill}
      </span>
    </motion.div>
  );
}