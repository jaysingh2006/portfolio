import { motion } from "framer-motion";
import {
  EyeIcon,
  ArrowDownTrayIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";

export default function CertificateCard({
  certificate,
  index,
}) {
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
        duration: 0.6,
        delay: index * 0.15,
      }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      className="
        overflow-hidden
        rounded-3xl
        border
        border-gray-700
        bg-[#111827]/70
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-[#38BDF8]
        hover:shadow-[0_0_35px_rgba(56,189,248,.25)]
      "
    >
      {/* Preview */}

      <div className="relative">
        <img
          src={certificate.image}
          alt={certificate.title}
          className="h-60 w-full object-cover bg-[#0F172A]"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/800x500/111827/FFFFFF?text=Certificate+Preview";
          }}
        />

        <span
          className="absolute left-4 top-4 rounded-full px-4 py-1 text-sm font-semibold text-white"
          style={{
            background: certificate.color,
          }}
        >
          {certificate.year}
        </span>
      </div>

      {/* Content */}

      <div className="p-7">
        <span
          className="inline-block rounded-full px-4 py-2 text-xs font-semibold"
          style={{
            color: certificate.color,
            border: `1px solid ${certificate.color}`,
          }}
        >
          {certificate.type}
        </span>

        <h3 className="mt-5 text-2xl font-bold text-white">
          {certificate.title}
        </h3>

        <p className="mt-3 leading-7 text-gray-400">
          {certificate.issuer}
        </p>

        {/* PDF */}

        <div className="mt-5 flex items-center gap-2 text-gray-400">
          <DocumentTextIcon
            className="h-5 w-5"
            style={{
              color: certificate.color,
            }}
          />

          <span>PDF Certificate Available</span>
        </div>

        {/* Buttons */}

        <div className="mt-8 grid grid-cols-2 gap-4">
          <button
            onClick={() =>
              window.open(certificate.file, "_blank")
            }
            className="
              flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-[#38BDF8]
              py-3
              font-semibold
              text-black
              transition
              hover:scale-105
            "
          >
            <EyeIcon className="h-5 w-5" />

            View
          </button>

          <a
            href={certificate.file}
            download
            className="
              flex
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-[#FF9900]
              py-3
              font-semibold
              text-black
              transition
              hover:scale-105
            "
          >
            <ArrowDownTrayIcon className="h-5 w-5" />

            Download
          </a>
        </div>
      </div>
    </motion.div>
  );
}