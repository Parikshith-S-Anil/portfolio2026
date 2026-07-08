import { Encryption } from "@/components/main/encryption";
import { Hero } from "@/components/main/hero";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";
import { Experience } from "@/components/main/experience";
import { Education } from "@/components/main/education";
import { getPortfolioData } from "@/lib/data";

export default function Home() {
  const data = getPortfolioData();

  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero personal={data.personal} />
        <Skills skills={data.skills} />
        <Experience experience={data.experience} />
        <Encryption />
        <Projects projects={data.projects} />
        <Education education={data.education} achievements={data.achievements} />
      </div>
    </main>
  );
}

