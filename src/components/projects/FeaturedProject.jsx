import { motion } from "framer-motion";
import {
  FaGithub,
  FaFileAlt,
  FaCheckCircle,
} from "react-icons/fa";

import ProjectButtons from "./ProjectButtons";
import ProjectGallery from "./ProjectGallery";
import { featuredProject } from "./projectData";

export default function FeaturedProject({
  screenshots,
  showGallery,
  setShowGallery,
}) {
  return (
    <section className="mt-24">
      {/* Heading */}

      <div className="text-center">
        <h2 className="text-5xl font-black">
          <span className="text-white">Featured</span>{" "}
          <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
            Project
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-gray-400">
          {featuredProject.subtitle}
        </p>
      </div>

      {/* Card */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mt-16 overflow-hidden rounded-3xl border border-gray-700 bg-[#111827]/70 backdrop-blur-xl"
      >
        <div className="grid gap-12 p-10 lg:grid-cols-2">
          {/* Left */}

          <div>
            <h3 className="text-3xl font-black text-white">
              {featuredProject.title}
            </h3>

            <p className="mt-6 leading-8 text-gray-400">
              {featuredProject.description}
            </p>

            {/* Technologies */}

            <div className="mt-10">
              <h4 className="mb-5 text-xl font-bold text-[#38BDF8]">
                Technologies
              </h4>

              <div className="flex flex-wrap gap-3">
                {featuredProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2 text-sm font-medium text-[#38BDF8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <ProjectButtons />
            </div>
          </div>

          {/* Right */}

          <div>
            <h4 className="mb-6 text-xl font-bold text-[#FF9900]">
              Project Highlights
            </h4>

            <div className="space-y-4">
              {featuredProject.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle
                    className="text-green-400"
                    size={20}
                  />

                  <span className="text-gray-300">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-12 grid gap-4">
              <a
                href={featuredProject.GitHub}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-2xl bg-[#24292F] py-4 font-semibold text-white transition hover:scale-105"
              >
                <FaGithub size={22} />

                View GitHub Repository
              </a>

              <a
                href={featuredProject.report}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 rounded-2xl bg-[#FF9900] py-4 font-semibold text-black transition hover:scale-105"
              >
                <FaFileAlt size={22} />

                View Project Report
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <ProjectGallery
        screenshots={screenshots}
        showGallery={showGallery}
        setShowGallery={setShowGallery}
      />
    </section>
  );
}