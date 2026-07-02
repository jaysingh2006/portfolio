import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#030712]">
      {/* Background Glow */}
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#FF9900]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-12 md:grid-cols-3">

          {/* Brand */}
          <div>
            <motion.h2
              whileHover={{ scale: 1.02 }}
              className="text-3xl font-bold tracking-tight"
            >
              <span className="text-white">Jay Singh </span>
              <span className="bg-gradient-to-r from-[#FF9900] to-sky-400 bg-clip-text text-transparent">
                Rajpurohit
              </span>
            </motion.h2>

            <p className="mt-5 max-w-sm leading-7 text-gray-400">
              Aspiring AWS Cloud & DevOps Engineer focused on building secure,
              scalable and reliable cloud infrastructure using modern DevOps
              practices.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Navigation
            </h3>

            <nav
              className="grid gap-3 text-gray-400"
              aria-label="Footer Navigation"
            >
              <a href="#about" className="transition hover:text-[#FF9900]">
                About
              </a>

              <a href="#skills" className="transition hover:text-[#FF9900]">
                Skills
              </a>

              <a href="#projects" className="transition hover:text-[#FF9900]">
                Projects
              </a>

              <a
                href="#certificates"
                className="transition hover:text-[#FF9900]"
              >
                Certificates
              </a>

              <a href="#contact" className="transition hover:text-[#FF9900]">
                Contact
              </a>
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Connect
            </h3>

            <div className="space-y-4">

              <a
                href="mailto:jayrazzpurohiit@gmail.com"
                className="flex items-center gap-3 text-gray-400 transition hover:text-white"
              >
                <FaEnvelope size={18} />
                <span>jayrazzpurohiit@gmail.com</span>
              </a>

              <a
                href="https://github.com/jaysingh2006"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 transition hover:text-white"
              >
                <FaGithub size={18} />
                <span>GitHub</span>
                <HiArrowUpRight size={14} />
              </a>

              <a
                href="https://linkedin.com/in/jay-singh-rajpurohit-600383418"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 transition hover:text-[#0A66C2]"
              >
                <FaLinkedin size={18} />
                <span>LinkedIn</span>
                <HiArrowUpRight size={14} />
              </a>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-gray-500 md:flex-row">

          <p>© {year} Jay Singh Rajpurohit. All rights reserved.</p>

          <p className="flex items-center gap-2">
            Built with
            <FaHeart
              size={16}
              className="text-red-500"
            />
            React, Vite & Tailwind CSS
          </p>

        </div>
      </div>
    </footer>
  );
}