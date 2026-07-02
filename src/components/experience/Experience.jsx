import SectionHeading from "./SectionHeading";
import Timeline from "./Timeline";
import ExperienceStats from "./ExperienceStats";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#030712] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <SectionHeading />

        {/* Timeline */}

        <Timeline />

        {/* Stats */}

        <ExperienceStats />

      </div>
    </section>
  );
}