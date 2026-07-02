import { motion } from "framer-motion";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import contactData from "./contactData";

export default function SocialLinks() {
  return (
    <div className="mt-24">
      {/* Heading */}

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
        className="mb-14 text-center"
      >
        <span
          className="
            inline-flex
            items-center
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
          SOCIAL PROFILES
        </span>

        <h3 className="mt-6 text-4xl font-black">
          <span className="text-white">
            Find Me
          </span>{" "}
          <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
            Online
          </span>
        </h3>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">
          Connect with me on GitHub and LinkedIn to explore my
          projects, certifications and cloud journey.
        </p>
      </motion.div>

      {/* Cards */}

      <div className="grid gap-8 md:grid-cols-2">
        {contactData.socials.map((social, index) => {
          const Icon = social.icon;

          return (
            <motion.a
              key={social.title}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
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
                scale: 1.03,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-gray-700
                bg-[#111827]/70
                p-8
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-[#38BDF8]
                hover:shadow-[0_0_35px_rgba(56,189,248,.25)]
              "
            >
              {/* Glow */}

              <div
                className="absolute inset-0 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-20"
                style={{
                  background: social.color,
                }}
              />

              {/* Icon */}

              <div
                className="relative flex h-16 w-16 items-center justify-center rounded-2xl"
                style={{
                  background: `${social.color}20`,
                  border: `2px solid ${social.color}`,
                }}
              >
                <Icon
                  className="h-8 w-8"
                  style={{
                    color: social.color,
                  }}
                />
              </div>

              <h3 className="relative mt-6 text-2xl font-bold text-white">
                {social.title}
              </h3>

              <p className="relative mt-3 break-all text-gray-400">
                {social.username}
              </p>

              <div className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-5 py-3 font-semibold text-black transition group-hover:bg-[#FF9900]">
                Visit Profile

                <ArrowTopRightOnSquareIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}