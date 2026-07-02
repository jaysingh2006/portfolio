import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

import footerData from "./footerData";

export default function FooterBrand() {
  return (
    <div>
      {/* Logo */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.6,
        }}
        viewport={{ once: true }}
        className="flex items-center gap-4"
      >
        <div
          className="
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            from-[#FF9900]
            to-[#38BDF8]
            text-2xl
            font-black
            text-white
            shadow-lg
          "
        >
          JR
        </div>

        <div>
          <h3 className="text-3xl font-black text-white">
            {footerData.name}
          </h3>

          <p className="mt-1 font-semibold text-[#38BDF8]">
            {footerData.role}
          </p>
        </div>
      </motion.div>

      {/* Description */}

      <motion.p
        initial={{
          opacity: 0,
          y: 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
          delay: 0.15,
        }}
        viewport={{ once: true }}
        className="mt-8 max-w-lg leading-8 text-gray-400"
      >
        {footerData.description}
      </motion.p>

      {/* Contact */}

      <div className="mt-10 space-y-5">

        <motion.div
          whileHover={{
            x: 6,
          }}
          className="flex items-center gap-4"
        >
          <FaMapMarkerAlt
            size={20}
            className="text-[#38BDF8]"
          />

          <span className="text-gray-300">
            {footerData.location}
          </span>
        </motion.div>

        <motion.a
          href={`mailto:${footerData.email}`}
          whileHover={{
            x: 6,
          }}
          className="flex items-center gap-4 text-gray-300 transition hover:text-[#FF9900]"
        >
          <FaEnvelope
            size={20}
            className="text-[#FF9900]"
          />

          {footerData.email}
        </motion.a>

        <motion.a
          href={`tel:${footerData.phone.replace(/\s+/g, "")}`}
          whileHover={{
            x: 6,
          }}
          className="flex items-center gap-4 text-gray-300 transition hover:text-[#10B981]"
        >
          <FaPhoneAlt
            size={20}
            className="text-[#10B981]"
          />

          {footerData.phone}
        </motion.a>

      </div>

      {/* Social Icons */}

      <div className="mt-10 flex flex-wrap gap-4">

        {footerData.socials.map((social) => {
          const Icon = social.icon;

          return (
            <motion.a
              key={social.name}
              href={social.url}
              target={
                social.url.startsWith("http")
                  ? "_blank"
                  : "_self"
              }
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.12,
                y: -5,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-xl
                border
                border-gray-700
                bg-[#111827]
                text-gray-300
                transition-all
                duration-300
                hover:border-[#38BDF8]
                hover:bg-[#38BDF8]
                hover:text-black
              "
              title={social.name}
            >
              <Icon size={20} />
            </motion.a>
          );
        })}

      </div>

    </div>
  );
}