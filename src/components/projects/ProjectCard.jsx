import { motion } from "framer-motion";
import {
  CodeBracketIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      transition={{
        duration: 0.3,
      }}
      className="
        overflow-hidden
        rounded-3xl
        border
        border-gray-700
        bg-[#111827]/70
        backdrop-blur-xl
        shadow-xl
      "
    >
      {/* Image */}

      {project.image && (
        <img
          src={project.image}
          alt={project.title}
          className="h-56 w-full object-cover"
        />
      )}

      {/* Content */}

      <div className="p-7">
        <h3 className="text-2xl font-bold text-white">
          {project.title}
        </h3>

        <p className="mt-4 leading-7 text-gray-400">
          {project.description}
        </p>

        {/* Technologies */}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies?.map((tech) => (
            <span
              key={tech}
              className="
                rounded-full
                border
                border-[#38BDF8]
                px-3
                py-1
                text-sm
                text-[#38BDF8]
              "
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}

        <div className="mt-8 flex flex-wrap gap-4">
          {project.GitHub && (
            <a
              href={project.GitHub}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex
                items-center
                gap-2
                rounded-xl
                border
                border-gray-600
                px-5
                py-3
                transition
                hover:bg-gray-800
              "
            >
              <CodeBracketIcon className="h-5 w-5" />

              GitHub
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex
                items-center
                gap-2
                rounded-xl
                bg-[#FF9900]
                px-5
                py-3
                font-semibold
                text-black
                transition
                hover:scale-105
              "
            >
              <ArrowTopRightOnSquareIcon className="h-5 w-5" />

              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}