import { motion } from "framer-motion";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

export default function ContactCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.a
      href={item.link}
      target={item.link.startsWith("http") ? "_blank" : "_self"}
      rel="noopener noreferrer"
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
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-gray-700
        bg-[#111827]/70
        p-8
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-[#38BDF8]
        hover:shadow-[0_0_35px_rgba(56,189,248,.25)]
      "
    >
      {/* Background Glow */}

      <div
        className="absolute inset-0 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-20"
        style={{
          background: item.color,
        }}
      />

      {/* Icon */}

      <div
        className="relative flex h-16 w-16 items-center justify-center rounded-2xl"
        style={{
          background: `${item.color}20`,
          border: `2px solid ${item.color}`,
        }}
      >
        <Icon
          className="h-8 w-8"
          style={{
            color: item.color,
          }}
        />
      </div>

      {/* Title */}

      <h3 className="relative mt-6 text-2xl font-bold text-white">
        {item.title}
      </h3>

      {/* Value */}

      <p className="relative mt-3 break-all leading-7 text-gray-400">
        {item.value}
      </p>

      {/* Action */}

      <div className="relative mt-8 flex items-center gap-2 font-semibold text-[#38BDF8]">
        <span>Open</span>

        <ArrowTopRightOnSquareIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
      </div>
    </motion.a>
  );
}