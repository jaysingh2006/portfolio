import { motion } from "framer-motion";
import {
  CalendarDaysIcon,
  BriefcaseIcon,
} from "@heroicons/react/24/outline";

export default function TimelineItem({ item, last }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -40,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.6,
      }}
      viewport={{ once: true }}
      className="relative flex gap-8"
    >
      {/* Timeline */}

      <div className="flex flex-col items-center">
        {/* Circle */}

        <div
          className="z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#030712] shadow-lg"
          style={{
            background: item.color,
          }}
        >
          <CalendarDaysIcon className="h-6 w-6 text-white" />
        </div>

        {/* Line */}

        {!last && (
          <div className="mt-2 h-full w-[2px] bg-gradient-to-b from-gray-600 to-transparent" />
        )}
      </div>

      {/* Card */}

      <motion.div
        whileHover={{
          y: -6,
          scale: 1.01,
        }}
        className="
          mb-10
          flex-1
          rounded-3xl
          border
          border-gray-700
          bg-[#111827]/70
          p-8
          backdrop-blur-xl
          transition-all
          duration-300
          hover:border-[#38BDF8]
        "
      >
        {/* Year */}

        <span
          className="inline-flex rounded-full px-4 py-2 text-sm font-semibold text-white"
          style={{
            background: item.color,
          }}
        >
          {item.year}
        </span>

        {/* Title */}

        <h3 className="mt-5 text-2xl font-bold text-white">
          {item.title}
        </h3>

        {/* Company */}

        <div className="mt-3 flex items-center gap-2 text-[#38BDF8]">
          <BriefcaseIcon className="h-5 w-5" />

          <span className="font-medium">
            {item.company}
          </span>
        </div>

        {/* Description */}

        <p className="mt-6 leading-8 text-gray-400">
          {item.description}
        </p>
      </motion.div>
    </motion.div>
  );
}