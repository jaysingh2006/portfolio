import { motion } from "framer-motion";
import certificatesData from "./certificatesData";

export default function SectionHeading() {
  return (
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
      className="mb-20 text-center"
    >
      {/* Badge */}

      <span
        className="
          inline-flex
          items-center
          rounded-full
          border
          border-[#FF9900]/30
          bg-[#FF9900]/10
          px-5
          py-2
          text-sm
          font-medium
          text-[#FF9900]
        "
      >
        CERTIFICATIONS & TRAINING
      </span>

      {/* Heading */}

      <h2 className="mt-6 text-5xl font-black">

        <span className="text-white">
          {certificatesData.title}
        </span>

      </h2>

      {/* Subtitle */}

      <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
        {certificatesData.subtitle}
      </p>
    </motion.div>
  );
}