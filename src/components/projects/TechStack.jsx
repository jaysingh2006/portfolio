import { motion } from "framer-motion";

export default function TechStack({ technologies }) {
  return (
    <div className="mt-8">

      <h4 className="mb-5 text-lg font-semibold text-[#38BDF8]">
        Technology Stack
      </h4>

      <div className="flex flex-wrap gap-3">

        {technologies.map((tech, index) => (
          <motion.span
            key={tech}
            initial={{
              opacity: 0,
              y: 15,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.05,
            }}
            viewport={{
              once: true,
            }}
            whileHover={{
              scale: 1.08,
            }}
            className="
              rounded-full
              border
              border-[#38BDF8]/40
              bg-[#111827]
              px-4
              py-2
              text-sm
              font-medium
              text-[#38BDF8]
              transition-all
              hover:border-[#FF9900]
              hover:text-[#FF9900]
            "
          >
            {tech}
          </motion.span>
        ))}

      </div>

    </div>
  );
}