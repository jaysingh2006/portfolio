import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

export default function ContactCTA() {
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
        duration: 0.8,
      }}
      viewport={{ once: true }}
      className="
        relative
        mt-24
        overflow-hidden
        rounded-[32px]
        border
        border-[#38BDF8]/20
        bg-gradient-to-r
        from-[#111827]
        via-[#0F172A]
        to-[#111827]
        p-12
        text-center
      "
    >
      {/* Background Glow */}

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#FF9900]/20 blur-[120px]" />

        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#38BDF8]/20 blur-[120px]" />
      </div>

      {/* Content */}

      <div className="relative z-10">
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="
            mx-auto
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-full
            border
            border-[#FF9900]
            bg-[#FF9900]/10
          "
        >
          <EnvelopeIcon className="h-10 w-10 text-[#FF9900]" />
        </motion.div>

        <h3 className="mt-8 text-4xl font-black">
          <span className="text-white">
            Let's Build
          </span>{" "}

          <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
            Something Amazing Together
          </span>
        </h3>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
          I'm currently looking for opportunities as a Junior AWS Cloud
          Engineer, Linux Administrator and DevOps Engineer.
          If you're hiring or have an exciting cloud project,
          I'd love to connect and discuss how I can contribute.
        </p>

        {/* Buttons */}

        <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <a
            href="mailto:jayrazzpurohiit@gmail.com"
            className="
              inline-flex
              items-center
              gap-3
              rounded-2xl
              bg-[#FF9900]
              px-8
              py-4
              font-bold
              text-black
              transition
              hover:scale-105
            "
          >
            <EnvelopeIcon className="h-5 w-5" />

            Email Me
          </a>

          <a
            href="https://wa.me/917878589677"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-3
              rounded-2xl
              border
              border-[#38BDF8]
              px-8
              py-4
              font-bold
              text-[#38BDF8]
              transition
              hover:bg-[#38BDF8]
              hover:text-black
            "
          >
            Chat on WhatsApp

            <ArrowRightIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}