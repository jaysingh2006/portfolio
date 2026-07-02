import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaBriefcase,
  FaCloud,
  FaBullseye,
} from "react-icons/fa";

const cards = [
  {
    icon: <FaGraduationCap size={28} />,
    title: "Education",
    description:
      "Bachelor of Computer Applications (BCA)\nGovernment Engineering College, Bikaner",
    color: "#FF9900",
  },
  {
    icon: <FaBriefcase size={28} />,
    title: "Internship",
    description:
      "AWS Cloud & DevOps Training\nCDTS - Center for Cloud & DevOps Training",
    color: "#38BDF8",
  },
  {
    icon: <FaCloud size={28} />,
    title: "Cloud Experience",
    description:
      "Hands-on practice with AWS EC2, IAM, VPC, Auto Scaling, ALB, CloudWatch and Linux.",
    color: "#10B981",
  },
  {
    icon: <FaBullseye size={28} />,
    title: "Career Goal",
    description:
      "Looking for opportunities as a Junior AWS Cloud / DevOps Engineer.",
    color: "#A855F7",
  },
];

export default function AboutCards() {
  return (
    <div className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
            delay: index * 0.12,
          }}
          viewport={{ once: true }}
          whileHover={{
            y: -8,
            scale: 1.03,
          }}
          className="
            rounded-3xl
            border
            border-gray-700
            bg-[#111827]/70
            p-7
            backdrop-blur-xl
            transition-all
            duration-300
            hover:border-[#38BDF8]
          "
        >
          <div
            className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{
              background: `${card.color}20`,
              color: card.color,
            }}
          >
            {card.icon}
          </div>

          <h3 className="text-xl font-bold text-white">
            {card.title}
          </h3>

          <p className="mt-4 whitespace-pre-line leading-7 text-gray-400">
            {card.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}