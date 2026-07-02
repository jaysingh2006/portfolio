import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaBriefcase,
  FaBullseye,
  FaMapMarkerAlt,
} from "react-icons/fa";

import aboutData from "./aboutData";
import AboutHighlights from "./AboutHighlights";

export default function AboutContent() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 60,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.8,
      }}
      viewport={{ once: true }}
    >
      {/* Section Badge */}

      <span
        className="
          inline-flex
          items-center
          rounded-full
          border
          border-[#38BDF8]/30
          bg-[#38BDF8]/10
          px-4
          py-2
          text-sm
          font-medium
          text-[#38BDF8]
        "
      >
        About Me
      </span>

      {/* Heading */}

      <h2 className="mt-6 text-5xl font-black leading-tight">
        <span className="text-white">
          Building My Career
        </span>

        <br />

        <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
          In Cloud Computing
        </span>
      </h2>

      {/* Description */}

      <p className="mt-8 text-lg leading-8 text-gray-300">
        {aboutData.description1}
      </p>

      <p className="mt-6 text-lg leading-8 text-gray-400">
        {aboutData.description2}
      </p>

      <p className="mt-6 text-lg leading-8 text-gray-400">
        {aboutData.description3}
      </p>

      {/* Information Cards */}

      <div className="mt-10 space-y-5">

        {/* Education */}

        <div className="flex items-start gap-4 rounded-2xl border border-gray-700 bg-[#111827]/60 p-5">

          <FaGraduationCap
            className="mt-1 text-[#FF9900]"
            size={24}
          />

          <div>
            <h3 className="font-semibold text-white">
              Education
            </h3>

            <p className="mt-1 text-gray-400">
              {aboutData.education}
            </p>

            <p className="text-gray-500">
              {aboutData.college}
            </p>
          </div>

        </div>

        {/* Internship */}

        <div className="flex items-start gap-4 rounded-2xl border border-gray-700 bg-[#111827]/60 p-5">

          <FaBriefcase
            className="mt-1 text-[#38BDF8]"
            size={24}
          />

          <div>
            <h3 className="font-semibold text-white">
              Internship
            </h3>

            <p className="mt-1 text-gray-400">
              {aboutData.internship}
            </p>
          </div>

        </div>

        {/* Career Goal */}

        <div className="flex items-start gap-4 rounded-2xl border border-gray-700 bg-[#111827]/60 p-5">

          <FaBullseye
            className="mt-1 text-green-400"
            size={24}
          />

          <div>
            <h3 className="font-semibold text-white">
              Career Goal
            </h3>

            <p className="mt-1 text-gray-400">
              AWS Cloud Engineer / DevOps Engineer
            </p>
          </div>

        </div>

        {/* Location */}

        <div className="flex items-start gap-4 rounded-2xl border border-gray-700 bg-[#111827]/60 p-5">

          <FaMapMarkerAlt
            className="mt-1 text-red-400"
            size={24}
          />

          <div>
            <h3 className="font-semibold text-white">
              Location
            </h3>

            <p className="mt-1 text-gray-400">
              {aboutData.location}
            </p>
          </div>

        </div>

      </div>

      {/* Highlights */}

      <div className="mt-12">
        <AboutHighlights />
      </div>

    </motion.div>
  );
}