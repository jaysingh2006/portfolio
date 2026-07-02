import { motion } from "framer-motion";

export default function HeroImage() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 80,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 1,
      }}
      className="relative flex items-center justify-center"
    >
      {/* Orange Glow */}

      <div className="absolute h-96 w-96 rounded-full bg-[#FF9900]/20 blur-[120px]" />

      {/* Blue Glow */}

      <div className="absolute h-[420px] w-[420px] rounded-full bg-[#38BDF8]/20 blur-[140px]" />

      {/* Rotating Border */}

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute
          h-[360px]
          w-[360px]
          rounded-full
          border-2
          border-dashed
          border-[#38BDF8]/40
        "
      />

      {/* Profile Image */}

      <motion.div
        whileHover={{
          scale: 1.03,
        }}
        transition={{
          duration: 0.3,
        }}
        className="
          relative
          z-10
          overflow-hidden
          rounded-full
          border-4
          border-[#FF9900]
          shadow-[0_0_50px_rgba(255,153,0,0.35)]
        "
      >
        <img
          src="/hero.jpeg"
          alt="Jay Singh Rajpurohit"
          className="
            h-[340px]
            w-[340px]
            object-cover
            md:h-[380px]
            md:w-[380px]
          "
        />
      </motion.div>

      {/* AWS Badge */}

      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="
          absolute
          right-0
          top-10
          rounded-2xl
          border
          border-[#FF9900]/30
          bg-[#111827]/90
          px-5
          py-3
          backdrop-blur-xl
        "
      >
        <p className="text-sm text-gray-400">
          AWS
        </p>

        <p className="font-bold text-[#FF9900]">
          Cloud Engineer
        </p>
      </motion.div>

      {/* Experience Badge */}

      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="
          absolute
          bottom-10
          left-0
          rounded-2xl
          border
          border-[#38BDF8]/30
          bg-[#111827]/90
          px-5
          py-3
          backdrop-blur-xl
        "
      >
        <p className="text-sm text-gray-400">
          Internship
        </p>

        <p className="font-bold text-[#38BDF8]">
          AWS Cloud
        </p>
      </motion.div>

      {/* Availability Badge */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="
          absolute
          -bottom-4
          rounded-full
          border
          border-green-500/30
          bg-green-500/10
          px-6
          py-2
          backdrop-blur-xl
        "
      >
        <span className="text-sm font-semibold text-green-400">
          🟢 Available for Opportunities
        </span>
      </motion.div>
    </motion.div>
  );
}