import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function StatsCounter({
  end = 100,
  suffix = "+",
  title = "Projects",
  color = "#38BDF8",
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    const duration = 2000;
    const increment = end / (duration / 20);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.05,
      }}
      transition={{
        duration: 0.3,
      }}
      className="rounded-2xl border border-gray-700 bg-[#111827]/70 p-6 text-center backdrop-blur-xl shadow-xl"
    >
      {/* Number */}
      <h3
        className="text-4xl font-black"
        style={{
          color: color,
          textShadow: `0 0 15px ${color}50`,
        }}
      >
        {count}
        {suffix}
      </h3>

      {/* Divider */}
      <div
        className="mx-auto my-4 h-1 w-16 rounded-full"
        style={{
          background: color,
        }}
      />

      {/* Title */}
      <p className="text-gray-300 font-medium tracking-wide">
        {title}
      </p>
    </motion.div>
  );
}