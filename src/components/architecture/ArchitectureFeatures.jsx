import { motion } from "framer-motion";
import architectureData from "./architectureData";

export default function ArchitectureFeatures() {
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
          PROJECT HIGHLIGHTS
        </span>

        <h3 className="mt-6 text-4xl font-black">

          <span className="text-white">
            Key
          </span>{" "}

          <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
            Features
          </span>

        </h3>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">
          Important AWS concepts implemented in my Auto Scaling
          Infrastructure project.
        </p>

      </motion.div>

      {/* Feature Cards */}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {architectureData.features.map((feature, index) => (

          <motion.div
            key={feature}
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
              delay: index * 0.1,
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -8,
              scale: 1.03,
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
              hover:shadow-[0_0_35px_rgba(56,189,248,.25)]
            "
          >
            {/* Icon */}

            <div className="mb-5 text-5xl">
              ✅
            </div>

            {/* Title */}

            <h4 className="text-xl font-bold text-white">
              {feature}
            </h4>

          </motion.div>

        ))}

      </div>

    </div>
  );
}