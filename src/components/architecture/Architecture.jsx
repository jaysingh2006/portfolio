import SectionHeading from "./SectionHeading";
import ArchitectureFlow from "./ArchitectureFlow";
import ArchitectureFeatures from "./ArchitectureFeatures";

export default function Architecture() {
  return (
    <section
      id="architecture"
      className="bg-[#030712] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <SectionHeading />

        {/* AWS Architecture Flow */}

        <ArchitectureFlow />

        {/* Project Features */}

        <ArchitectureFeatures />

      </div>
    </section>
  );
}