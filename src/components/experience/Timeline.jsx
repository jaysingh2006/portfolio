import experienceData from "./experienceData";
import TimelineItem from "./TimelineItem";

export default function Timeline() {
  return (
    <div className="mx-auto max-w-5xl">
      {experienceData.timeline.map((item, index) => (
        <TimelineItem
          key={`${item.year}-${item.title}`}
          item={item}
          last={index === experienceData.timeline.length - 1}
        />
      ))}
    </div>
  );
}