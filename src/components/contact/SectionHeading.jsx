import { motion } from "framer-motion";
import contactData from "./contactData";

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
          border-[#10B981]/30
          bg-[#10B981]/10
          px-5
          py-2
          text-sm
          font-medium
          text-[#10B981]
        "
      >
        LET'S CONNECT
      </span>

      {/* Heading */}

      <h2 className="mt-6 text-5xl font-black">

        <span className="text-white">
          {contactData.title.split(" ")[0]}
        </span>{" "}

        <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
          {contactData.title.split(" ").slice(1).join(" ")}
        </span>

      </h2>

      {/* Subtitle */}

      <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
        {contactData.subtitle}
      </p>

      {/* Decorative Line */}

      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "120px" }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mx-auto mt-8 h-1 rounded-full bg-gradient-to-r from-[#FF9900] to-[#38BDF8]"
      />
    </motion.div>
  );
}