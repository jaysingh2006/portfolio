import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroTerminal from "./HeroTerminal";
import HeroSocial from "./HeroSocial";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#030712] px-6 pt-28 pb-20 text-white"
    >
      {/* Animated Background */}

      <HeroBackground />

      <div className="mx-auto max-w-7xl">

        {/* Top Hero */}

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}

          <div>

            <HeroContent />

            <HeroSocial />

          </div>

          {/* Right */}

          <HeroImage />

        </div>

        {/* Terminal */}

        <div className="mt-20">

          <HeroTerminal />

        </div>

      </div>
    </section>
  );
}