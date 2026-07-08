"use client";

import React from "react";
import { motion } from "framer-motion";
import { BriefcaseIcon, MapPinIcon, CalendarIcon } from "@heroicons/react/24/solid";

interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string[];
}

interface ExperienceProps {
  experience: ExperienceItem[];
}

export const Experience = ({ experience }: ExperienceProps) => {
  if (!experience || experience.length === 0) return null;

  return (
    <section
      id="experience"
      className="flex flex-col items-center justify-center py-20 relative z-30 px-4 md:px-10"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10 text-center">
        Work Experience
      </h1>

      <div className="w-full max-w-4xl relative mt-10">
        {/* Central timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/80 via-cyan-500/80 to-transparent transform md:-translate-x-1/2" />

        <div className="space-y-12">
          {experience.map((item, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <div
                key={idx}
                className={`relative flex flex-col md:flex-row items-start md:items-center justify-between w-full ${
                  isLeft ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-[#030014] border-2 border-cyan-400 transform -translate-x-1/2 flex items-center justify-center z-10 shadow-lg shadow-cyan-500/30">
                  <div className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse" />
                </div>

                {/* Content Panel */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`w-full md:w-[45%] ml-10 md:ml-0 p-6 rounded-2xl border border-purple-500/25 bg-black/45 backdrop-blur-xl shadow-xl hover:border-cyan-400/40 transition duration-300`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-500/10 pb-3 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <BriefcaseIcon className="h-5 w-5 text-purple-400 shrink-0" />
                        {item.role}
                      </h3>
                      <span className="text-sm font-semibold text-cyan-400 mt-1 block">
                        {item.company}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 text-xs text-gray-400 mb-4 font-medium">
                    <div className="flex items-center gap-1.5">
                      <CalendarIcon className="h-4 w-4 text-purple-300/70" />
                      <span>{item.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPinIcon className="h-4 w-4 text-cyan-300/70" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  <ul className="list-disc list-outside pl-4 space-y-2 text-sm text-gray-300">
                    {item.description.map((bullet, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Spacer for layout grid alignment */}
                <div className="hidden md:block w-[45%]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
