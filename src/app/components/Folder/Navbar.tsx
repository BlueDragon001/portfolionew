'use client'
import React, { useState, useEffect } from "react";
import { FaInstagram, FaFacebook, FaTiktok, FaGithub, FaLinkedin } from "react-icons/fa";
import userdata from '@/data/userdata.json';

const Navbar: React.FC = () => {
  const NAV_LINKS = [
    { name: "HOME", url: "#home" },
    { name: "BIO", url: "#bio" },
    { name: "STATS", url: "#skills" },
    { name: "CONTACT", url: "#contact" },
  ];

  const socialLinks = userdata.socialLinks || [];
  const SOCIAL_ICONS = [
    { icon: <FaGithub />, url: socialLinks.find(link => link.platform === "GitHub")?.url || "#" },
    { icon: <FaLinkedin />, url: socialLinks.find(link => link.platform === "LinkedIn")?.url || "#" },
    { icon: <FaInstagram />, url: socialLinks.find(link => link.platform === "Instagram")?.url || "#" },
    { icon: <FaFacebook />, url: socialLinks.find(link => link.platform === "Facebook")?.url || "#" },
    { icon: <FaTiktok />, url: socialLinks.find(link => link.platform === "TikTok")?.url || "#" },
  ];

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(NAV_LINKS[0].name);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track overall scroll progress down the page
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track which section is active
  useEffect(() => {
    const sections = NAV_LINKS
      .map((link) => document.querySelector(link.url))
      .filter((el): el is Element => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = NAV_LINKS.find((link) => link.url === `#${entry.target.id}`);
            if (match) setActiveSection(match.name);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* Desktop: full-height rail docked to the right edge */}
      <nav className="hidden lg:flex fixed inset-y-0 right-0 z-50 w-20 flex-col items-center bg-black/60 backdrop-blur-md border-l border-gray-800/70 font-sans">
        {/* Full-height track, spans the entire rail */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gray-800" />
        {/* Progress fill — reflects scroll position down the page */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-0 w-px bg-red-600 transition-[height] duration-150 ease-out"
          style={{ height: `${scrollProgress}%` }}
        />

        {/* Top: live scroll readout */}
        <div className="relative flex flex-col items-center pt-8 pb-4">
          <span className="text-[10px] tracking-[0.2em] text-gray-500 tabular-nums">
            {String(Math.round(scrollProgress)).padStart(2, "0")}
          </span>
        </div>

        {/* Center: nav dots, vertically centered in the rail */}
        <div className="relative flex-1 flex items-center justify-center">
          <ul className="flex flex-col gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.name;
              return (
                <li key={link.name} className="group relative flex items-center justify-center">
                  <span
                    className={`absolute right-full mr-3 text-sm sm:text-base md:text-lg tracking-[0.2em] whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? "opacity-100 translate-x-0 text-red-600"
                        : "opacity-0 translate-x-2 text-gray-400 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  >
                    {link.name}
                  </span>
                  <a href={link.url} aria-label={link.name} className="relative flex items-center justify-center w-6 h-6 cursor-default">
                    <span
                      className={`block rounded-full border transition-all duration-200 ${
                        isActive
                          ? "w-[10px] h-[10px] bg-red-600 border-red-600 shadow-[0_0_10px_2px_rgba(220,38,38,0.55)]"
                          : "w-[7px] h-[7px] bg-black border-gray-500 group-hover:border-red-600 group-hover:scale-125"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bottom: socials, uniform circular icon buttons */}
        <div className="relative flex flex-col items-center gap-3 pb-8 pt-4">
          {SOCIAL_ICONS.map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center w-9 h-9 rounded-full text-gray-400 hover:text-red-600 transition-colors duration-200"
            >
              <span className="absolute inset-0 rounded-full border border-gray-800 group-hover:border-red-600/60 transition-colors duration-200" />
              <span className="relative flex items-center justify-center w-4 h-4 text-[15px] leading-none transition-transform duration-200 group-hover:scale-110">
                {social.icon}
              </span>
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile: compact toggle, top-right */}
      <div className="flex lg:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          className="flex items-center gap-2 bg-black/60 backdrop-blur-md border border-gray-700 rounded-full px-4 py-2"
        >
          <span
            className={`block w-4 h-px bg-white transition-transform duration-200 ${mobileOpen ? "rotate-45 translate-y-[1px]" : ""}`}
          />
          <span className="text-white text-xs tracking-[0.2em]">{mobileOpen ? "CLOSE" : "MENU"}</span>
        </button>
      </div>

      {/* Mobile: slide-in panel from the right, mirrors the desktop scroller */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-56 bg-black/95 backdrop-blur-md z-40 transform transition-transform duration-300 ease-out flex flex-col justify-center items-end pr-8 gap-10 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-6 text-right">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.name;
            return (
              <a
                key={link.name}
                href={link.url}
                style={{ cursor: 'default' }}
                onClick={() => {
                  setActiveSection(link.name);
                  setMobileOpen(false);
                }}
                className={`text-xl sm:text-2xl tracking-wide transition-colors duration-200 ${
                  isActive ? "text-red-600" : "text-white hover:text-red-600"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        <div className="flex gap-3">
          {SOCIAL_ICONS.map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center w-10 h-10 rounded-full text-gray-400 hover:text-red-600 transition-colors duration-200"
            >
              <span className="absolute inset-0 rounded-full border border-gray-700 group-hover:border-red-600/60 transition-colors duration-200" />
              <span className="relative flex items-center justify-center w-4 h-4 text-base leading-none transition-transform duration-200 group-hover:scale-110">
                {social.icon}
              </span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;