'use client'
import React, { useState } from "react";
import {FaInstagram, FaFacebook, FaTiktok, FaGithub, FaLinkedin } from "react-icons/fa";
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
  const [selectedNav, setSelectedNav] = useState("0");

  return (
    <nav className="sticky top-0 left-0 right-0 bg-black/60 backdrop-blur-md text-gray-400 font-sans z-50">
      <div className="max-w-auto mx-auto px-4 md:px-8 lg:px-12 py-2 relative flex justify-between lg:justify-center items-center gap-4">
        {/* Left side - Desktop only (lg and up) */}
        <div className="hidden lg:absolute lg:left-6 lg:flex items-center space-x-8">
          {/* Desktop nav */}
          <div className="flex space-x-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                
                className={`text-2xl md:text-3xl transition-colors duration-200 nav-wrapper text-white hover:text-red-600`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Right side - Desktop only (lg and up) */}
        <div className="hidden lg:absolute lg:right-6 lg:flex items-center space-x-4 text-xl">
          {SOCIAL_ICONS.map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className=" text-xl border border-gray-700 rounded-full p-2 text-white hover:text-red-600 transition-colors duration-200"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden ml-auto">
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            <h1 style={{ fontSize:'1rem', cursor:'default'}} className="text-white transition-colors duration-200">MENU</h1>
            {/* {mobileOpen ? <FaTimes size={24} /> : <FaBars size={24} />} */}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-black px-6 pb-4 space-y-4">
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                className={`text-2xl md:text-3xl transition-colors duration-200 ${
                  selectedNav === link.name
                    ? 'text-red-600'
                    : 'hover:text-white text-white'
                }`}
                onClick={() => {
                  setSelectedNav(link.name);
                  setMobileOpen(false);
                }}
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="flex space-x-4 text-xl mt-2">
            {SOCIAL_ICONS.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-600 transition-colors duration-200"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
