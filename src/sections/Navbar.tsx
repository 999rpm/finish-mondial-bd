"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import logoBlue from "@/../public/navbar/finish_b.png";
import logoWhite from "@/../public/navbar/finish_w.png";

const navLinks = [
  { label: "ABOUT", href: "/about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "EVENTS", href: "#events" },
  { label: "TEAM", href: "#team" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const fullScreenHeight = window.innerHeight;
      setIsScrolled(window.scrollY > fullScreenHeight * 0.9);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const baseTransition = "transition-all duration-300 ease-in-out";

  const navContainerStyle = isScrolled
    ? "bg-white/80 backdrop-blur-md shadow-lg py-2 px-6 top-4 rounded-[50px]"
    : "bg-black/50 backdrop-blur-sm text-white rounded-none py-4 px-8 top-0";

  const linkHoverStyle = isScrolled
    ? "hover:text-gray-700 text-[#1968b3]"
    : "hover:text-[#8ac75a] text-white";

  const buttonStyle = isScrolled
    ? "border-[#1968b3] text-[#1968b3] hover:bg-[#1968b3] hover:text-white"
    : "border-white text-white hover:bg-white hover:text-black";

  return (
    <header className="fixed left-0 right-0 z-50 flex justify-center w-full pointer-events-none">
      <div
        className={`w-full max-w-full pointer-events-auto ${baseTransition} relative ${isScrolled ? "px-4 mt-4" : "px-0 mt-0"}`}
      >
        <div
          className={`flex justify-between items-center ${baseTransition} ${navContainerStyle}`}
        >
          <Link href="/" className="shrink-0">
            <Image
              src={isScrolled ? logoBlue : logoWhite}
              alt="Finish Mondial logo"
              className={`w-auto object-contain ${baseTransition} ${isScrolled ? "h-16" : "h-20"}`}
            />
          </Link>

          <nav className="hidden md:flex gap-8 font-medium">
            {navLinks.map((link) => (
              <Link
                href={link.href}
                key={link.label}
                className={`${baseTransition} ${linkHoverStyle}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              className={`hidden md:block border-2 h-10 rounded-full px-6 font-medium tracking-wide ${baseTransition} ${buttonStyle}`}
            >
              JOIN US
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`${isScrolled ? "text-black" : "text-white"}`}
              >
                {isMobileMenuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </>
                ) : (
                  <>
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
        <div
          className={`absolute top-full left-4 right-4 mt-2 bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 origin-top md:hidden ${
            isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col p-6 gap-4 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-800 font-medium hover:text-[#1968b3]" // Updated hover to match your blue
              >
                {link.label}
              </Link>
            ))}
            {/* Added buttonStyle and baseTransition here */}
            <button
              className={`border-2 rounded-full py-2 font-medium transition-colors ${baseTransition} ${buttonStyle}`}
            >
              JOIN US
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
