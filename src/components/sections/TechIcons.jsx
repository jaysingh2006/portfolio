import {
  FaAws,
  FaDocker,
  FaLinux,
  FaGitHub,
} from "react-icons/fa";

import { motion } from "framer-motion";

const icons = [
  FaAws,
  FaDocker,
  FaLinux,
  FaGitHub,
];

export default function TechIcons() {
  return (
    <>
      {icons.map((Icon, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4 + index,
            repeat: Infinity,
          }}
          className="absolute text-4xl text-[#FF9900]/70"
          style={{
            top: `${20 + index * 15}%`,
            right: `${5 + index * 5}%`,
          }}
        >
          <Icon />
        </motion.div>
      ))}
    </>
  );
}