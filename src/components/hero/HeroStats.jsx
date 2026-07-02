import { motion } from "framer-motion";
import {
  FaAward,
  FaBriefcase,
  FaCamera,
  FaCloud,
} from "react-icons/fa";

const stats = [
  {
    icon: FaAward,
    value: "2+",
    label: "AWS Certificates",
    color: "#FF9900",
  },
  {
    icon: FaBriefcase,
    value: "1",
    label: "Cloud Internship",
    color: "#38BDF8",
  },
  {
    icon: FaCamera,
    value: "31+",
    label: "Project Screenshots",
    color: "#10B981",
  },
  {
    icon: FaCloud,
    value: "100%",
    label: "Hands-on AWS",
    color: "#A855F7",
  },
];

export default function HeroStats() {
  return (
    <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
      {stats.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.label}
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            whileHover={{
              y: -8,
              scale: 1.04,
            }}
            className="
              group
              rounded-3xl
              border
              border-gray-700
              bg-[#111827]/70
              p-6
              text-center
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-[#38BDF8]
              hover:shadow-[0_0_30px_rgba(56,189,248,.25)]
            "
          >
            {/* Icon */}

            <div
              className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: `${item.color}20`,
                border: `2px solid ${item.color}`,
              }}
            >
              <Icon
                size={28}
                color={item.color}
              />
            </div>

            {/* Number */}

            <h3
              className="text-3xl font-black"
              style={{
                color: item.color,
              }}
            >
              {item.value}
            </h3>

            {/* Label */}

            <p className="mt-2 text-sm leading-6 text-gray-400">
              {item.label}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}