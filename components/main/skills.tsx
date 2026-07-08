import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";

interface SkillItem {
  name: string;
  category: string;
  icon: string;
}

interface SkillsProps {
  skills: SkillItem[];
}

export const Skills = ({ skills }: SkillsProps) => {
  if (!skills || skills.length === 0) return null;

  // Filter skills by category
  const languages = skills.filter((s) => s.category === "Languages");
  const frameworks = skills.filter((s) => s.category === "Frameworks");
  const webTech = skills.filter((s) => s.category === "Web Technologies");
  const databases = skills.filter((s) => s.category === "Databases");
  const softSkills = skills.filter((s) => s.category === "Soft Skills");

  return (
    <section
      id="skills"
      style={{ transform: "scale(0.9)" }}
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
    >
      <SkillText />

      {/* Languages Row */}
      {languages.length > 0 && (
        <div className="flex flex-row justify-center flex-wrap mt-4 gap-5 items-center max-w-5xl z-10">
          {languages.map((skill, i) => (
            <SkillDataProvider
              key={skill.name}
              icon={skill.icon}
              name={skill.name}
              width={75}
              height={75}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Frameworks & Tools Row */}
      {frameworks.length > 0 && (
        <div className="flex flex-row justify-center flex-wrap mt-4 gap-5 items-center max-w-5xl z-10">
          {frameworks.map((skill, i) => (
            <SkillDataProvider
              key={skill.name}
              icon={skill.icon}
              name={skill.name}
              width={75}
              height={75}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Web Tech Row */}
      {webTech.length > 0 && (
        <div className="flex flex-row justify-center flex-wrap mt-4 gap-5 items-center max-w-5xl z-10">
          {webTech.map((skill, i) => (
            <SkillDataProvider
              key={skill.name}
              icon={skill.icon}
              name={skill.name}
              width={75}
              height={75}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Databases Row */}
      {databases.length > 0 && (
        <div className="flex flex-row justify-center flex-wrap mt-4 gap-5 items-center max-w-5xl z-10">
          {databases.map((skill, i) => (
            <SkillDataProvider
              key={skill.name}
              icon={skill.icon}
              name={skill.name}
              width={75}
              height={75}
              index={i}
            />
          ))}
        </div>
      )}

      {/* Soft Skills Row */}
      {softSkills.length > 0 && (
        <div className="flex flex-row justify-center flex-wrap mt-4 gap-5 items-center max-w-5xl z-10">
          {softSkills.map((skill, i) => (
            <SkillDataProvider
              key={skill.name}
              icon={skill.icon}
              name={skill.name}
              width={70}
              height={70}
              index={i}
            />
          ))}
        </div>
      )}

      <div className="w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
          >
            <source src="/videos/skills-bg.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
};
