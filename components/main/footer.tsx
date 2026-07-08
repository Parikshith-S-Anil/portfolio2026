import Link from "next/link";
import { FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
}

interface FooterProps {
  personal: PersonalInfo;
}

export const Footer = ({ personal }: FooterProps) => {
  return (
    <div className="w-full bg-transparent text-gray-200 shadow-lg p-[15px] border-t border-purple-500/10 mt-10">
      <div className="w-full flex flex-col items-center justify-center max-w-6xl m-auto">
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 py-6 border-b border-purple-500/10">
          {/* Logo & title */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-bold text-[18px] bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {personal.name}
            </h3>
            <p className="text-xs text-gray-400 mt-1">DotNet Full Stack Developer</p>
          </div>

          {/* Contact Details */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-300">
            {personal.phone && (
              <a href={`tel:${personal.phone}`} className="flex items-center gap-2 hover:text-cyan-400 transition">
                <FaPhone className="text-cyan-400 text-xs" />
                <span>{personal.phone}</span>
              </a>
            )}
            {personal.email && (
              <a href={`mailto:${personal.email}`} className="flex items-center gap-2 hover:text-purple-400 transition">
                <FaEnvelope className="text-purple-400 text-xs" />
                <span>{personal.email}</span>
              </a>
            )}
            {personal.linkedin && (
              <a href={personal.linkedin} target="_blank" rel="noreferrer noopener" className="flex items-center gap-2 hover:text-cyan-400 transition">
                <FaLinkedin className="text-cyan-400 text-xs" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>

        <div className="mt-6 text-[13px] text-gray-500 text-center">
          &copy; {personal.name} {new Date().getFullYear()}. All rights reserved.
        </div>
      </div>
    </div>
  );
};

