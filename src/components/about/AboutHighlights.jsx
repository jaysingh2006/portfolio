import { motion } from "framer-motion";
import aboutData from "./aboutData";

export default function AboutHighlights() {
  return (
    <div>
      <h3 className="mb-6 text-xl font-bold text-white">
        Technical Highlights
      </h3>

      <div className="flex flex-wrap gap-4">
        {aboutData.highlights.map((item, index) => (
          <motion.div
            key={item}
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.4,
              delay: index * 0.08,
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -4,
              scale: 1.05,
            }}
            className="
              group
              rounded-full
              border
              border-gray-700
              bg-[#111827]/70
              px-5
              py-3
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-[#38BDF8]
              hover:bg-[#0F172A]
            "
          >
            <span
              className="
                text-sm
                font-medium
                text-gray-300
                transition-colors
                duration-300
                group-hover:text-[#38BDF8]
              "
            >
              {item}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}