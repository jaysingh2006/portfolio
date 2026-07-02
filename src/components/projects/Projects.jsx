import { useState } from "react";

import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";

import { otherProjects } from "./projectData";

export default function Projects() {
  const images = import.meta.glob(
    "../../assets/aws-autoscaling/*.{png,jpg,jpeg}",
    {
      eager: true,
    }
  );

  const screenshots = Object.entries(images)
    .sort(([a], [b]) =>
      a.localeCompare(b, undefined, {
        numeric: true,
      })
    )
    .map(([, image]) => image.default);

  const [showGallery, setShowGallery] = useState(false);

  return (
    <section
      id="projects"
      className="bg-[#030712] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <div className="mb-20 text-center">

          <h2 className="text-5xl font-black">

            <span className="text-white">
              My
            </span>{" "}

            <span className="bg-gradient-to-r from-[#FF9900] to-[#38BDF8] bg-clip-text text-transparent">
              Projects
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            Practical AWS Cloud projects developed during my
            internship and learning journey, focused on
            High Availability, Auto Scaling, Linux Administration,
            Networking and Cloud Infrastructure.
          </p>

        </div>

        {/* Featured Project */}

        <FeaturedProject
          screenshots={screenshots}
          showGallery={showGallery}
          setShowGallery={setShowGallery}
        />

        {/* Other Projects */}

        {otherProjects.length > 0 && (

          <div className="mt-28">

            <h2 className="mb-14 text-center text-4xl font-black">

              <span className="text-white">
                More
              </span>{" "}

              <span className="bg-gradient-to-r from-[#38BDF8] to-[#10B981] bg-clip-text text-transparent">
                Projects
              </span>

            </h2>

            <div className="grid gap-8 lg:grid-cols-2">

              {otherProjects.map((project, index) => (

                <ProjectCard
                  key={index}
                  project={project}
                />

              ))}

            </div>

          </div>

        )}

      </div>
    </section>
  );
}