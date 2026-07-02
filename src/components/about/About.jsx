import { motion } from "framer-motion";

import AboutImage from "./AboutImage";
import AboutContent from "./AboutContent";
import AboutCards from "./AboutCards";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#030712] py-24 text-white"
    >
      {/* Background Glow */}

      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-[#FF9900]/10 blur-[140px]" />

      <div className="absolute right-0 bottom-20 h-96 w-96 rounded-full bg-[#38BDF8]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Section Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span
            className="
              inline-block
              rounded-full
              border
              border-[#38BDF8]/30
              bg-[#38BDF8]/10
              px-5
              py-2
              text-sm
              font-medium
              text-[#38BDF8]
            "
          >
            ABOUT ME
          </span>

          <h2 className="mt-6 text-5xl font-black">

            <span className="text-white">
              Know
            </span>{" "}

            <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
              More About Me
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            Passionate about AWS Cloud, Linux and DevOps with hands-on
            experience in building secure and scalable cloud
            infrastructure while continuously learning modern cloud
            technologies.
          </p>
        </motion.div>

        {/* Main Grid */}

        <div className="grid items-center gap-20 lg:grid-cols-2">

          <AboutImage />

          <AboutContent />

        </div>

        {/* Cards */}

        <AboutCards />

      </div>
    </section>
  );
}