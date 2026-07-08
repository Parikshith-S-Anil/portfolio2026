import { HeroContent } from "@/components/sub/hero-content";

interface PersonalInfo {
  name: string;
  title: string;
  objective: string;
}

interface HeroProps {
  personal: PersonalInfo;
}

export const Hero = ({ personal }: HeroProps) => {
  return (
    <div className="relative flex flex-col h-full w-full" id="about-me">
      <video
        autoPlay
        muted
        loop
        className="rotate-180 absolute top-[-340px] left-0 w-full h-full object-cover -z-20"
      >
        <source src="/videos/blackhole.webm" type="video/webm" />
      </video>

      <HeroContent personal={personal} />
    </div>
  );
};

