"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import * as SiIcons from "react-icons/si";
import * as FaIcons from "react-icons/fa";
import * as TbIcons from "react-icons/tb";

type SkillDataProviderProps = {
  icon: string;
  name: string;
  width: number;
  height: number;
  index: number;
};

// Map icon name to React Icon component
const getIconComponent = (iconName: string) => {
  if (!iconName) return null;
  if (iconName.startsWith("Si")) {
    return (SiIcons as any)[iconName];
  }
  if (iconName.startsWith("Fa")) {
    return (FaIcons as any)[iconName];
  }
  if (iconName.startsWith("Tb")) {
    return (TbIcons as any)[iconName];
  }
  return null;
};

// Automap skill names to React Icons
const autoMapIcon = (skillName: string): string => {
  const name = skillName.toLowerCase().trim();
  if (name === "c#") return "SiCsharp";
  if (name === "c") return "SiC";
  if (name === "c++" || name === "cpp") return "SiCplusplus";
  if (name === "dart") return "SiDart";
  if (name.includes("flutter")) return "SiFlutter";
  if (name.includes("angular")) return "SiAngular";
  if (name === "react" || name === "reactjs" || name === "react.js") return "SiReact";
  if (name === "react native") return "SiReact";
  if (name === "typescript" || name === "ts") return "SiTypescript";
  if (name === "javascript" || name === "js") return "SiJavascript";
  if (name === "jquery") return "SiJquery";
  if (name === "git") return "SiGit";
  if (name === "github") return "SiGithub";
  if (name.includes("dotnet") || name === ".net" || name === ".net core" || name.includes("asp.net")) return "SiDotnet";
  if (name.includes("entity framework")) return "SiDotnet";
  if (name === "sql" || name === "mssql" || name.includes("sql server")) return "SiMicrosoftsqlserver";
  if (name === "postgresql" || name === "postgres") return "SiPostgresql";
  if (name === "mysql") return "SiMysql";
  if (name === "mongodb" || name === "mongo") return "SiMongodb";
  if (name === "html" || name === "html5") return "SiHtml5";
  if (name === "css" || name === "css3") return "SiCss3";
  if (name === "bootstrap") return "SiBootstrap";
  if (name === "tailwind" || name === "tailwindcss") return "SiTailwindcss";
  if (name === "node" || name === "node.js" || name === "nodejs") return "SiNodedotjs";
  if (name === "express" || name === "expressjs") return "SiExpress";
  if (name === "docker") return "SiDocker";
  if (name === "figma") return "SiFigma";
  if (name === "python") return "SiPython";
  if (name.includes("openjdk") || name === "java") return "SiOpenjdk";
  if (name.includes("gen ai") || name.includes("openai") || name === "ai") return "SiOpenai";
  
  return "";
};

export const SkillDataProvider = ({
  icon,
  name,
  width,
  height,
  index,
}: SkillDataProviderProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const imageVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const animationDelay = 0.08;
  const resolvedIcon = icon || autoMapIcon(name);
  const isImage = resolvedIcon && (resolvedIcon.endsWith(".png") || resolvedIcon.endsWith(".jpg") || resolvedIcon.endsWith(".svg"));
  const IconComponent = !isImage ? getIconComponent(resolvedIcon) : null;


  return (
    <motion.div
      ref={ref}
      initial="hidden"
      variants={imageVariants}
      animate={inView ? "visible" : "hidden"}
      custom={index}
      transition={{ delay: index * animationDelay }}
      className="flex flex-col items-center justify-center p-2 group relative cursor-pointer"
      title={name}
    >
      <div className="flex items-center justify-center w-[70px] h-[70px] rounded-xl bg-purple-950/15 border border-purple-500/10 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.25)] transition duration-300 items-center justify-center">
        {isImage ? (
          <Image
            src={`/skills/${icon}`}
            width={width}
            height={height}
            alt={name}
            className="object-contain"
          />
        ) : IconComponent ? (
          <IconComponent
            className="text-white hover:text-cyan-400 transition"
            style={{ width: `${width - 25}px`, height: `${height - 25}px` }}
          />
        ) : (
          <span className="text-[10px] font-bold text-gray-400 text-center px-1 break-words">
            {name}
          </span>
        )}
      </div>
      <span className="absolute bottom-[-15px] scale-0 group-hover:scale-100 transition duration-150 text-[10px] text-purple-300 font-semibold bg-[#030014] px-2 py-0.5 rounded border border-purple-500/30 shadow-md whitespace-nowrap z-10">
        {name}
      </span>
    </motion.div>
  );
};

