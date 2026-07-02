import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloudIcon } from "@heroicons/react/24/outline";

export default function LoadingScreen({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#030712]"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: {
                duration: 0.6,
                ease: "easeInOut",
              },
            }}
            role="status"
            aria-live="polite"
          >
            {/* Background Glow */}

            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF9900]/10 blur-3xl" />

              <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-3xl" />
            </div>

            <div className="relative z-10 flex flex-col items-center">

              {/* Logo */}

              <motion.div
                animate={{
                  y: [0, -6, 0],
                  scale: [1, 1.03, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  ease: "easeInOut",
                }}
                className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#FF9900]/40 bg-[#111827] shadow-[0_0_40px_rgba(255,153,0,0.25)]"
              >
                <CloudIcon className="h-12 w-12 text-[#FF9900]" />
              </motion.div>

              {/* Name */}

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.15,
                }}
                className="mt-8 text-center text-3xl font-bold tracking-tight text-white md:text-4xl"
              >
                Jay Singh Rajpurohit
              </motion.h1>

              {/* Role */}

              <motion.p
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: 0.3,
                }}
                className="mt-2 text-sm tracking-wide text-gray-400 md:text-base"
              >
                AWS Cloud & DevOps Engineer
              </motion.p>

              {/* Loading Text */}

              <motion.p
                animate={{
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.4,
                  ease: "easeInOut",
                }}
                className="mt-8 text-sm font-medium text-sky-400"
              >
                Preparing Experience...
              </motion.p>

              {/* Progress Bar */}

              <div className="mt-5 h-1.5 w-64 overflow-hidden rounded-full bg-gray-800">
                <motion.div
                  initial={{
                    width: 0,
                  }}
                  animate={{
                    width: "100%",
                  }}
                  transition={{
                    duration: 1.6,
                    ease: "easeInOut",
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-[#FF9900] via-sky-400 to-emerald-400"
                />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && children}
    </>
  );
}