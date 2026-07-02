import { motion, AnimatePresence } from "framer-motion";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function ImageModal({
  open,
  image,
  current,
  total,
  onClose,
}) {
  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-lg p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Background Click */}

        <div
          className="absolute inset-0"
          onClick={onClose}
        />

        {/* Modal */}

        <motion.div
          initial={{
            scale: 0.9,
            opacity: 0,
            y: 20,
          }}
          animate={{
            scale: 1,
            opacity: 1,
            y: 0,
          }}
          exit={{
            scale: 0.9,
            opacity: 0,
            y: 20,
          }}
          transition={{
            duration: 0.3,
          }}
          className="relative z-10 w-full max-w-6xl"
        >
          {/* Close Button */}

          <button
            onClick={onClose}
            className="absolute right-0 top-[-60px] rounded-full bg-white/10 p-3 text-white transition hover:bg-red-500"
            aria-label="Close Image"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>

          {/* Image */}

          <motion.img
            src={image}
            alt="AWS Screenshot"
            initial={{
              scale: 0.95,
            }}
            animate={{
              scale: 1,
            }}
            transition={{
              duration: 0.3,
            }}
            className="max-h-[80vh] w-full rounded-2xl border border-gray-700 object-contain shadow-2xl"
          />

          {/* Counter */}

          <div className="mt-6 text-center text-gray-300">
            {current + 1} / {total}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}