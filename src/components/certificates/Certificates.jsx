import SectionHeading from "./SectionHeading";
import CertificateGrid from "./CertificateGrid";
import AchievementBanner from "./AchievementBanner";

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="bg-[#030712] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <SectionHeading />

        {/* Certificates Grid */}

        <CertificateGrid />

        {/* Achievement Banner */}

        <AchievementBanner />

      </div>
    </section>
  );
}