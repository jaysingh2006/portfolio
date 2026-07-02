import { motion } from "framer-motion";

export default function ArchitectureCard({
  item,
  index,
  isLast,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
      }}
      viewport={{ once: true }}
      className="flex flex-col items-center"
    >
      {/* Card */}

      <motion.div
        whileHover={{
          scale: 1.05,
          y: -8,
        }}
        className="
          relative
          w-full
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
        {/* Glow */}

        <div
          className="absolute inset-0 rounded-3xl opacity-10 blur-2xl"
          style={{
            background: item.color,
          }}
        />

        {/* Icon */}

        <div
          className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full text-4xl shadow-lg"
          style={{
            background: `${item.color}20`,
            border: `2px solid ${item.color}`,
          }}
        >
          {item.icon}
        </div>

        {/* Title */}

        <h3
          className="relative mt-6 text-2xl font-bold"
          style={{
            color: item.color,
          }}
        >
          {item.title}
        </h3>

        {/* Description */}

        <p className="relative mt-4 leading-7 text-gray-400">
          {item.description}
        </p>
      </motion.div>

      {/* Arrow */}

      {!isLast && (
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.6,
          }}
          className="my-5 text-4xl text-[#38BDF8]"
        >
          ↓
        </motion.div>
      )}
    </motion.div>
  );
}