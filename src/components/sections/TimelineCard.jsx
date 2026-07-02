import { motion } from "framer-motion";
import {
  AcademicCapIcon,
  BriefcaseIcon,
  TrophyIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";

const iconMap = {
  education: <AcademicCapIcon className="h-6 w-6" />,
  internship: <BriefcaseIcon className="h-6 w-6" />,
  certificate: <TrophyIcon className="h-6 w-6" />,
  project: <RocketLaunchIcon className="h-6 w-6" />,
};

export default function TimelineCard({
  year,
  title,
  subtitle,
  type = "education",
}) {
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
      className="relative flex gap-6"
    >
      {/* Timeline */}

      <div className="flex flex-col items-center">

        {/* Circle */}

        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-full
            bg-gradient-to-br
            from-[#FF9900]
            to-[#38BDF8]
            text-white
            shadow-xl
          "
        >
          {iconMap[type]}
        </div>

        {/* Line */}

        <div className="mt-2 h-full w-1 rounded-full bg-gradient-to-b from-[#FF9900] to-[#38BDF8]" />

      </div>

      {/* Content */}

      <motion.div
        whileHover={{
          scale: 1.02,
          y: -4,
        }}
        className="
          mb-10
          flex-1
          rounded-3xl
          border
          border-gray-700
          bg-[#111827]/70
          p-6
          backdrop-blur-xl
          shadow-xl
        "
      >
        <span className="rounded-full bg-[#38BDF8]/20 px-3 py-1 text-sm font-semibold text-[#38BDF8]">
          {year}
        </span>

        <h3 className="mt-4 text-2xl font-bold text-white">
          {title}
        </h3>

        <p className="mt-3 leading-7 text-gray-400">
          {subtitle}
        </p>
      </motion.div>
    </motion.div>
  );
}