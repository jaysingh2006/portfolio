import { motion } from "framer-motion";
import SkillCard from "./SkillCard";

export default function SkillCategory({ category, index }) {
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
        delay: index * 0.15,
      }}
      viewport={{ once: true }}
      whileHover={{
        y: -8,
      }}
      className="
        rounded-3xl
        border
        border-gray-700
        bg-[#111827]/70
        p-8
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-[#38BDF8]
        hover:shadow-[0_0_35px_rgba(56,189,248,.15)]
      "
    >
      {/* Category Title */}

      <h3 className="mb-8 text-2xl font-bold text-[#FF9900]">
        {category.title}
      </h3>

      {/* Skills Grid */}

      <div className="grid grid-cols-2 gap-4">

        {category.skills.map((skill, skillIndex) => (
          <SkillCard
            key={skill}
            skill={skill}
            index={skillIndex}
          />
        ))}

      </div>
    </motion.div>
  );
}