import architectureData from "./architectureData";
import ArchitectureCard from "./ArchitectureCard";

export default function ArchitectureFlow() {
  return (
    <div className="mx-auto max-w-4xl">

      {architectureData.flow.map((item, index) => (

        <ArchitectureCard
          key={item.title}
          item={item}
          index={index}
          isLast={index === architectureData.flow.length - 1}
        />

      ))}

    </div>
  );
}