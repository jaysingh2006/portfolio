import { motion } from "framer-motion";

export default function AboutImage() {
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
      className="relative flex justify-center"
    >
      {/* Orange Glow */}

      <div className="absolute h-80 w-80 rounded-full bg-[#FF9900]/20 blur-[100px]" />

      {/* Blue Glow */}

      <div className="absolute h-96 w-96 rounded-full bg-[#38BDF8]/15 blur-[120px]" />

      {/* Animated Border */}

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
          h-[330px]
          w-[330px]
          rounded-full
          border-2
          border-dashed
          border-[#38BDF8]/40
        "
      />

      {/* Image */}

      <motion.div
        whileHover={{
          scale: 1.03,
        }}
        className="
          relative
          z-10
          overflow-hidden
          rounded-3xl
          border-4
          border-[#FF9900]
          shadow-[0_0_40px_rgba(255,153,0,.35)]
        "
      >
        <img
          src="/hero.jpeg"
          alt="Jay Singh Rajpurohit"
          className="
            h-[420px]
            w-[340px]
            object-cover
          "
        />
      </motion.div>

      {/* AWS Badge */}

      <motion.div
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="
          absolute
          right-0
          top-6
          rounded-2xl
          border
          border-[#FF9900]/30
          bg-[#111827]/90
          px-4
          py-3
          backdrop-blur-xl
        "
      >
        <p className="text-xs text-gray-400">
          AWS
        </p>

        <p className="font-bold text-[#FF9900]">
          Cloud Engineer
        </p>
      </motion.div>

      {/* Experience */}

      <motion.div
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="
          absolute
          bottom-8
          left-0
          rounded-2xl
          border
          border-[#38BDF8]/30
          bg-[#111827]/90
          px-4
          py-3
          backdrop-blur-xl
        "
      >
        <p className="text-xs text-gray-400">
          Experience
        </p>

        <p className="font-bold text-[#38BDF8]">
          AWS Internship
        </p>
      </motion.div>
    </motion.div>
  );
}