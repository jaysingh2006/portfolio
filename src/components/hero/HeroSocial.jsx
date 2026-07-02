import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    link: "https://github.com/jaysingh2006",
    color: "#ffffff",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    link: "https://linkedin.com/in/jay-singh-rajpurohit-600383418",
    color: "#0A66C2",
  },
  {
    name: "Email",
    icon: FaEnvelope,
    link: "mailto:jayrazzpurohiit@gmail.com",
    color: "#FF9900",
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    link: "https://wa.me/917878589677",
    color: "#25D366",
  },
];

export default function HeroSocial() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="mt-10 flex flex-wrap items-center gap-4"
    >
      {socialLinks.map((social, index) => {
        const Icon = social.icon;

        return (
          <motion.a
            key={social.name}
            href={social.link}
            target={social.link.startsWith("http") ? "_blank" : "_self"}
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.12,
              y: -5,
            }}
            whileTap={{
              scale: 0.95,
            }}
            transition={{
              duration: 0.2,
              delay: index * 0.05,
            }}
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              border
              border-gray-700
              bg-[#111827]/70
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-[#38BDF8]
              hover:shadow-[0_0_25px_rgba(56,189,248,.25)]
            "
            title={social.name}
          >
            <Icon
              size={24}
              style={{
                color: social.color,
              }}
            />
          </motion.a>
        );
      })}
    </motion.div>
  );
}