import { motion } from "framer-motion";
import footerData from "./footerData";

export default function FooterLinks() {
  return (
    <div className="grid gap-12 md:grid-cols-2">

      {/* Quick Links */}

      <div>

        <h3 className="mb-6 text-2xl font-bold text-[#38BDF8]">
          Quick Links
        </h3>

        <div className="grid grid-cols-2 gap-4">

          {footerData.quickLinks.map((link, index) => (

            <motion.a
              key={link.name}
              href={link.href}
              initial={{
                opacity: 0,
                x: -20,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                x: 8,
              }}
              className="
                flex
                items-center
                gap-3
                text-gray-400
                transition
                hover:text-[#FF9900]
              "
            >
              <span className="text-[#38BDF8]">
                →
              </span>

              {link.name}

            </motion.a>

          ))}

        </div>

      </div>

      {/* Tech Stack */}

      <div>

        <h3 className="mb-6 text-2xl font-bold text-[#38BDF8]">
          Tech Stack
        </h3>

        <div className="flex flex-wrap gap-3">

          {footerData.techStack.map((tech, index) => (

            <motion.span
              key={tech}
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.08,
                y: -3,
              }}
              className="
                rounded-full
                border
                border-[#38BDF8]/30
                bg-[#111827]
                px-4
                py-2
                text-sm
                font-medium
                text-[#38BDF8]
                transition-all
                hover:border-[#FF9900]
                hover:bg-[#FF9900]
                hover:text-black
              "
            >
              {tech}
            </motion.span>

          ))}

        </div>

      </div>

    </div>
  );
}