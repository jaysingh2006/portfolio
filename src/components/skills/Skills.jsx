import SectionHeading from "./SectionHeading";
import SkillCategory from "./SkillCategory";
import LearningNow from "./LearningNow";
import skillsData from "./skillsData";

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#030712] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <SectionHeading />

        {/* Skill Categories */}

        <div className="grid gap-8 lg:grid-cols-2">

          {skillsData.categories.map((category, index) => (
            <SkillCategory
              key={category.title}
              category={category}
              index={index}
            />
          ))}

        </div>

        {/* Currently Learning */}

        <LearningNow />

      </div>
    </section>
  );
}