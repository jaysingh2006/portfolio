import { motion } from "framer-motion";
import skillsData from "./skillsData";

export default function LearningNow() {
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
        className="text-center"
      >
        <span
          className="
            inline-flex
            items-center
            rounded-full
            border
            border-[#10B981]/30
            bg-[#10B981]/10
            px-5
            py-2
            text-sm
            font-medium
            text-[#10B981]
          "
        >
          CURRENTLY LEARNING
        </span>

        <h3 className="mt-6 text-4xl font-black">

          <span className="text-white">
            Continuous
          </span>{" "}

          <span className="bg-gradient-to-r from-[#10B981] to-[#38BDF8] bg-clip-text text-transparent">
            Learning
          </span>

        </h3>

        <p className="mx-auto mt-5 max-w-2xl text-gray-400">
          I continuously improve my cloud and DevOps skills by learning
          modern technologies and building practical projects.
        </p>
      </motion.div>

      {/* Learning Cards */}

      <div className="mt-12 flex flex-wrap justify-center gap-5">

        {skillsData.learning.map((item, index) => (

          <motion.div
            key={item}
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.4,
              delay: index * 0.12,
            }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.08,
              y: -5,
            }}
            className="
              rounded-full
              border
              border-[#10B981]/40
              bg-[#111827]/70
              px-8
              py-4
              text-lg
              font-semibold
              text-[#10B981]
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-[#38BDF8]
              hover:text-[#38BDF8]
              hover:shadow-[0_0_25px_rgba(56,189,248,.3)]
            "
          >
            🚀 {item}
          </motion.div>

        ))}

      </div>

    </div>
  );
}