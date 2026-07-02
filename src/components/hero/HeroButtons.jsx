import { motion } from "framer-motion";
import {
  FaDownload,
  FaEye,
  FaFolderOpen,
} from "react-icons/fa";

export default function HeroButtons() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 0.4,
        duration: 0.8,
      }}
      className="mt-10 flex flex-wrap gap-5"
    >
      {/* Download Resume */}

      <a
        href="/resume.pdf"
        download
        className="
          inline-flex
          items-center
          gap-3
          rounded-2xl
          bg-[#FF9900]
          px-8
          py-4
          font-bold
          text-black
          shadow-lg
          transition-all
          duration-300
          hover:scale-105
          hover:bg-[#ffad33]
        "
      >
        <FaDownload size={18} />
        Download Resume
      </a>

      {/* View Resume */}

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="
          inline-flex
          items-center
          gap-3
          rounded-2xl
          border
          border-[#38BDF8]
          bg-[#111827]/60
          px-8
          py-4
          font-bold
          text-[#38BDF8]
          backdrop-blur-xl
          transition-all
          duration-300
          hover:scale-105
          hover:bg-[#38BDF8]
          hover:text-black
        "
      >
        <FaEye size={18} />
        View Resume
      </a>

      {/* View Projects */}

      <a
        href="#projects"
        className="
          inline-flex
          items-center
          gap-3
          rounded-2xl
          border
          border-gray-600
          bg-[#111827]/60
          px-8
          py-4
          font-bold
          text-white
          backdrop-blur-xl
          transition-all
          duration-300
          hover:scale-105
          hover:border-[#FF9900]
          hover:text-[#FF9900]
        "
      >
        <FaFolderOpen size={18} />
        View Projects
      </a>
    </motion.div>
  );
}