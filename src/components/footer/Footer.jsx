import { motion } from "framer-motion";

import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import BackToTop from "./BackToTop";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer
        className="
          relative
          overflow-hidden
          bg-[#020617]
          border-t
          border-gray-800
          text-white
        "
      >
        {/* Background Glow */}

        <div className="absolute inset-0 overflow-hidden">

          <div
            className="
              absolute
              -top-32
              -left-32
              h-72
              w-72
              rounded-full
              bg-[#FF9900]/10
              blur-[120px]
            "
          />

          <div
            className="
              absolute
              -bottom-32
              -right-32
              h-80
              w-80
              rounded-full
              bg-[#38BDF8]/10
              blur-[140px]
            "
          />

        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-20">

          {/* Top Section */}

          <div className="grid gap-16 lg:grid-cols-2">

            <FooterBrand />

            <FooterLinks />

          </div>

          {/* Divider */}

          <motion.div
            initial={{
              width: 0,
            }}
            whileInView={{
              width: "100%",
            }}
            transition={{
              duration: 1,
            }}
            viewport={{
              once: true,
            }}
            className="
              my-14
              h-px
              bg-gradient-to-r
              from-transparent
              via-gray-600
              to-transparent
            "
          />

          {/* Bottom */}

          <div
            className="
              flex
              flex-col
              items-center
              justify-between
              gap-6
              text-center
              md:flex-row
            "
          >

            <p className="text-gray-400">
              © {currentYear}{" "}

              <span className="font-semibold text-white">
                Jay Singh Rajpurohit
              </span>

              . All Rights Reserved.
            </p>

            <p className="text-gray-500">

              Built with{" "}

              <span className="font-semibold text-[#61DAFB]">
                React
              </span>

              {" • "}

              <span className="font-semibold text-[#A855F7]">
                Vite
              </span>

              {" • "}

              <span className="font-semibold text-[#38BDF8]">
                Tailwind CSS
              </span>

            </p>

          </div>

        </div>

      </footer>

      {/* Floating Button */}

      <BackToTop />

    </>
  );
}