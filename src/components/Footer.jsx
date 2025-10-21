import React from 'react';
import { FaGithub, FaFacebookF, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const year = new Date().getFullYear();
  const socialLinks = [
    { icon: <FaGithub />, url: "#", color: "text-teal-400" },
    { icon: <FaFacebookF />, url: "https://www.facebook.com/", color: "text-blue-600" },
    { icon: <FaLinkedinIn />, url: "#", color: "text-blue-400" },
    { icon: <FaInstagram />, url: "#", color: "text-pink-500" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 text-gray-300 py-16 overflow-hidden">
      {/* Neon Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-96 h-96 bg-teal-500/20 rounded-full top-[-100px] left-[-100px] blur-3xl"></div>
        <div className="absolute w-72 h-72 bg-cyan-500/20 rounded-full bottom-[-80px] right-[-80px] blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Text */}
        <p className="text-center md:text-left text-sm md:text-base z-10 relative">
          Made with <span className="text-red-500">❤️</span> by <span className="font-semibold text-teal-400">Alim</span> • © {year}
        </p>

        {/* Social Icons */}
        <div className="flex gap-6 justify-center md:justify-end z-10 relative">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full bg-gray-800/20 backdrop-blur-md shadow-lg hover:${link.color} hover:shadow-[0_0_20px_rgba(45,212,191,0.6)] hover:scale-125 transition-all duration-500`}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-12 border-t border-gray-700 pt-4 text-center text-xs text-gray-500 z-10 relative">
        Designed & Built by <span className="font-semibold text-teal-400">Alim</span> with ❤️
      </div>
    </footer>
  );
};

export default Footer;
