import { motion } from "framer-motion";
import certificatesData from "./certificatesData";

export default function AchievementBanner() {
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
          ACHIEVEMENTS
        </span>

        <h3 className="mt-6 text-4xl font-black">

          <span className="text-white">
            Professional
          </span>{" "}

          <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
            Highlights
          </span>

        </h3>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">
          Milestones achieved during my AWS Cloud learning journey,
          practical training and internship.
        </p>

      </motion.div>

      {/* Achievement Cards */}

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {certificatesData.achievements.map((achievement, index) => (

          <motion.div
            key={achievement}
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
              p-7
              text-center
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-[#38BDF8]
              hover:shadow-[0_0_30px_rgba(56,189,248,.25)]
            "
          >

            {/* Icon */}

            <div className="mb-5 text-5xl">
              🏆
            </div>

            {/* Achievement */}

            <h4 className="text-lg font-bold text-white leading-7">
              {achievement}
            </h4>

          </motion.div>

        ))}

      </div>

    </div>
  );
}