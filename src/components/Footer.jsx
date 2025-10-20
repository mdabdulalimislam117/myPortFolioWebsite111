import React from 'react';
import { FaGithub, FaFacebookF, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-300 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Text */}
        <p className="text-center md:text-left text-sm md:text-base">
          Made with <span className="text-red-500">❤️</span> by <span className="font-semibold text-teal-400">Alim</span> • © {year}
        </p>

        {/* Social Icons */}
        <div className="flex gap-6 justify-center md:justify-end">
          <a
            href="https://github.com/mdabdulalimislam117"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-teal-400 transition-colors duration-300"
          >
            <FaGithub size={20} />
          </a>
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-blue-600 transition-colors duration-300"
          >
            <FaFacebookF size={20} />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
          >
            <FaLinkedinIn size={20} />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-pink-500 transition-colors duration-300"
          >
            <FaInstagram size={20} />
          </a>
        </div>
      </div>

      {/* Bottom line */}
      <div className="mt-6 border-t border-gray-700 pt-4 text-center text-xs text-gray-500">
        Designed & Built by Alim with ❤️
      </div>
    </footer>
  );
};

export default Footer;
