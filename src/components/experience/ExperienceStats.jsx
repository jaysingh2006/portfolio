import { motion } from "framer-motion";
import experienceData from "./experienceData";

export default function ExperienceStats() {
  return (
    <div className="mt-24">

      {/* Heading */}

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
          duration: 0.7,
        }}
        viewport={{ once: true }}
        className="mb-14 text-center"
      >
        <h3 className="text-4xl font-bold">

          <span className="text-white">
            Learning
          </span>{" "}

          <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
            Highlights
          </span>

        </h3>

        <p className="mt-4 text-gray-400">
          My progress through practical learning, AWS projects and certifications.
        </p>

      </motion.div>

      {/* Cards */}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {experienceData.stats.map((item, index) => (

          <motion.div
            key={item.title}
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -8,
              scale: 1.04,
            }}
            className="
              rounded-3xl
              border
              border-gray-700
              bg-[#111827]/70
              p-8
              text-center
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-[#38BDF8]
            "
          >
            {/* Number */}

            <div
              className="text-5xl font-black"
              style={{
                color: item.color,
              }}
            >
              {item.value}
            </div>

            {/* Title */}

            <h4 className="mt-5 text-xl font-bold text-white">
              {item.title}
            </h4>

            {/* Description */}

            <p className="mt-3 text-sm leading-7 text-gray-400">
              {item.description}
            </p>

          </motion.div>

        ))}

      </div>

    </div>
  );
}