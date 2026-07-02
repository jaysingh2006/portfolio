import { motion } from "framer-motion";

export default function FloatingClouds() {
  return (
    <>
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
          }}
          className="absolute rounded-full bg-white/10 blur-2xl"
          style={{
            width: `${80 + i * 30}px`,
            height: `${50 + i * 20}px`,
            left: `${10 + i * 18}%`,
            top: `${10 + i * 12}%`,
          }}
        />
      ))}
    </>
  );
}