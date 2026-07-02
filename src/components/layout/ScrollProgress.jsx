import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    mass: 0.2,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Main Progress Bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[9999] h-[3px] origin-left bg-gradient-to-r from-[#FF9900] via-sky-400 to-emerald-400"
      />

      {/* Soft Glow */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[9998] h-[6px] origin-left bg-gradient-to-r from-[#FF9900] via-sky-400 to-emerald-400 opacity-30 blur-sm"
      />
    </>
  );
}