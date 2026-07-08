'use client';
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";

interface PersonalInfo {
  name: string;
  linkedin: string;
  github: string;
}

interface NavbarProps {
  personal: PersonalInfo;
}

const NAV_LINKS = [
  { title: "About me", link: "#about-me" },
  { title: "Skills", link: "#skills" },
  { title: "Experience", link: "#experience" },
  { title: "Projects", link: "#projects" },
  { title: "Education", link: "#education" },
];

export const Navbar = ({ personal }: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001427] backdrop-blur-md z-50 px-10">
      {/* Navbar Container */}
      <div className="w-full h-full flex items-center justify-between m-auto px-[10px]">
        {/* Logo + Name */}
        <Link
          href="#about-me"
          className="flex items-center"
        >
          <Image
            src="/logo.png"
            alt="Logo"
            width={70}
            height={70}
            draggable={false}
            priority
            className="cursor-pointer"
          />

          <div className="hidden md:flex font-bold ml-[10px] text-gray-300 hover:text-white transition">
            {personal.name}
          </div>
        </Link>

        {/* Web Navbar */}
        <div className="hidden md:flex w-[600px] h-full flex-row items-center justify-between md:mr-20">
          <div className="flex items-center justify-between w-full h-auto border border-[rgba(112,66,248,0.38)] bg-[rgba(3,0,20,0.37)] mr-[15px] px-[20px] py-[10px] rounded-full text-gray-200">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[rgb(112,66,248)] transition text-sm"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Social Icons (Web) */}
        <div className="hidden md:flex flex-row gap-5">
          {personal.github && (
            <Link
              href={personal.github}
              target="_blank"
              rel="noreferrer noopener"
              title="GitHub"
            >
              <RxGithubLogo className="h-6 w-6 text-white hover:text-purple-400 transition" />
            </Link>
          )}
          {personal.linkedin && (
            <Link
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              title="LinkedIn"
            >
              <RxLinkedinLogo className="h-6 w-6 text-white hover:text-cyan-400 transition" />
            </Link>
          )}
        </div>


        {/* Hamburger Menu */}
        <button
          className="md:hidden text-white focus:outline-none text-4xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-[#030014] p-5 flex flex-col items-center text-gray-300 md:hidden border-b border-purple-500/20">
          {/* Links */}
          <div className="flex flex-col items-center gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[rgb(112,66,248)] transition text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
          </div>


          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-6">
            {personal.github && (
              <Link
                href={personal.github}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <RxGithubLogo className="h-8 w-8 text-white hover:text-purple-400 transition" />
              </Link>
            )}
            {personal.linkedin && (
              <Link
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <RxLinkedinLogo className="h-8 w-8 text-white hover:text-cyan-400 transition" />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
};