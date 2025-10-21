import React from "react";
import { FaExternalLinkAlt, FaCode } from "react-icons/fa";

export const ProjectSection = () => {
  const projects = [
    {
      title: "Country App",
      description:
        "A responsive web app built with HTML, CSS, Tailwind CSS, JavaScript & React. Explore countries with live data, search & filter functionality, and a clean dark/light theme interface.",
      live: "https://portfoliocountrya.netlify.app/",
      code: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "A modern, responsive portfolio website built with HTML, CSS, Tailwind CSS & React. Showcases projects, skills, and contact information with a clean and interactive UI.",
      live: "#",
      code: "#",
    },
    {
      title: "Book App",
      description:
        "A responsive web app built with HTML, CSS, Tailwind CSS, JavaScript & React. Users can browse, search, and manage books with an interactive UI and live state management.",
      live: "https://portfoliotodoa.netlify.app/",
      code: "#",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          My <span className="text-teal-400">Projects</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gray-800/40 border border-gray-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_0_25px_rgba(45,212,191,0.4)] transition-all duration-500 hover:-translate-y-2 backdrop-blur-md"
            >
              {/* Animated gradient border */}
              <div className="absolute inset-0 border-2 border-transparent rounded-2xl group-hover:border-teal-400/50 group-hover:shadow-[0_0_25px_rgba(45,212,191,0.3)] transition-all duration-700"></div>

              {/* Card Content */}
              <div className="relative z-10 p-6">
                <h3 className="text-2xl font-semibold mb-3 text-white group-hover:text-teal-400 transition">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex justify-between items-center text-sm">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-teal-400 hover:underline hover:scale-105 transition"
                  >
                    Live Demo <FaExternalLinkAlt className="text-xs" />
                  </a>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-teal-400 hover:scale-105 transition"
                  >
             
                  </a>
                </div>
              </div>

              {/* Overlay hover effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-teal-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
