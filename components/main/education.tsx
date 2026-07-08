"use client";

import React from "react";
import { motion } from "framer-motion";
import { AcademicCapIcon, TrophyIcon, StarIcon } from "@heroicons/react/24/solid";

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  gpa: string;
}

interface EducationProps {
  education: EducationItem[];
  achievements: string[];
}

export const Education = ({ education, achievements }: EducationProps) => {
  return (
    <section
      id="education"
      className="flex flex-col items-center justify-center py-20 relative z-30 px-4 md:px-10 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full mt-10">
        {/* Education Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-3 border-b border-purple-500/20 pb-4">
            <AcademicCapIcon className="h-8 w-8 text-cyan-400" />
            <h2 className="text-3xl font-bold text-white">Education</h2>
          </div>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl border border-purple-500/20 bg-black/40 backdrop-blur-md hover:border-cyan-400/35 transition duration-300 shadow-lg"
              >
                <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                  <h3 className="text-lg font-bold text-white">{edu.degree}</h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300">
                    {edu.duration}
                  </span>
                </div>
                <p className="text-sm font-semibold text-purple-300 mb-3">{edu.institution}</p>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>{edu.location}</span>
                  <span className="font-bold text-cyan-400">{edu.gpa}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-3 border-b border-purple-500/20 pb-4">
            <TrophyIcon className="h-8 w-8 text-purple-400" />
            <h2 className="text-3xl font-bold text-white">Achievements</h2>
          </div>

          <div className="p-6 rounded-2xl border border-purple-500/20 bg-black/40 backdrop-blur-md shadow-lg space-y-5">
            {achievements.map((ach, index) => (
              <div key={index} className="flex items-start gap-3">
                <StarIcon className="h-5 w-5 text-purple-400 mt-1 shrink-0" />
                <p className="text-gray-300 text-sm leading-relaxed">{ach}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
