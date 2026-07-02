import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2">

      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
        className="flex flex-col items-center"
      >

        <span className="text-sm text-gray-400">
          Scroll Down
        </span>

        <div className="mt-2 h-12 w-6 rounded-full border border-white flex justify-center">

          <motion.div
            animate={{
              y: [0, 18, 0],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
            }}
            className="mt-2 h-2 w-2 rounded-full bg-[#FF9900]"
          />

        </div>

      </motion.div>

    </div>
  );
}