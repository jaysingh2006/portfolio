import { motion } from "framer-motion";

export default function TechBadge({ title, color = "#38BDF8" }) {
  return (
    <motion.span
      whileHover={{
        scale: 1.08,
        y: -2,
      }}
      whileTap={{
        scale: 0.95,
      }}
      className="inline-flex items-center rounded-full border px-4 py-2 text-sm font-semibold backdrop-blur-lg transition-all duration-300"
      style={{
        borderColor: color,
        color: color,
        boxShadow: `0 0 15px ${color}30`,
      }}
    >
      {title}
    </motion.span>
  );
}