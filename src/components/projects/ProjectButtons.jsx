import {
  FaGithub,
  FaFileAlt,
  FaImages,
} from "react-icons/fa";

import { featuredProject } from "./projectData";

export default function ProjectButtons({
  onOpenGallery,
}) {
  return (
    <div className="mt-10 flex flex-wrap gap-4">

      {/* GitHub */}

      <a
        href={featuredProject.github}
        target="_blank"
        rel="noopener noreferrer"
        className="
          inline-flex
          items-center
          gap-3
          rounded-2xl
          bg-[#24292F]
          px-6
          py-4
          font-semibold
          text-white
          transition-all
          duration-300
          hover:scale-105
          hover:bg-black
        "
      >
        <FaGithub size={20} />

        GitHub
      </a>

      {/* Project Report */}

      <a
        href={featuredProject.report}
        target="_blank"
        rel="noopener noreferrer"
        className="
          inline-flex
          items-center
          gap-3
          rounded-2xl
          bg-[#FF9900]
          px-6
          py-4
          font-semibold
          text-black
          transition-all
          duration-300
          hover:scale-105
          hover:bg-[#ffad33]
        "
      >
        <FaFileAlt size={20} />

        View Report
      </a>

      {/* Gallery */}

      <button
        onClick={onOpenGallery}
        className="
          inline-flex
          items-center
          gap-3
          rounded-2xl
          border
          border-[#38BDF8]
          bg-[#38BDF8]/10
          px-6
          py-4
          font-semibold
          text-[#38BDF8]
          transition-all
          duration-300
          hover:scale-105
          hover:bg-[#38BDF8]
          hover:text-black
        "
      >
        <FaImages size={20} />

        View Gallery
      </button>

    </div>
  );
}