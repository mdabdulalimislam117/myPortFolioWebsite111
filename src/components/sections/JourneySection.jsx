import React from "react";
import { FaPlayCircle, FaReact, FaLaptopCode, FaRocket } from "react-icons/fa";

const JourneySection = () => {
  const timeline = [
    {
      icon: <FaPlayCircle />,
      title: "Started Learning Web Development",
      date: "January 2025",
      desc: "Began my journey with HTML, CSS, and JavaScript — learning the fundamentals of building modern, responsive websites.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Built My First Project",
      date: "March 2025",
      desc: 'Created my first front-end project "Figma Shope" — a responsive e-commerce landing page with interactive features.',
    },
    {
      icon: <FaReact />,
      title: "Learned React & Tailwind CSS",
      date: "June 2025",
      desc: "Dived into modern frameworks like React and Tailwind CSS to build dynamic, reusable, and responsive UIs.",
    },
    {
      icon: <FaRocket />,
      title: "Started Portfolio Website",
      date: "October 2025",
      desc: "Currently developing my personal portfolio website to showcase my skills, projects, and growth as a front-end developer.",
    },
  ];

  return (
    <section id="journey" className="py-24 bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          My <span className="text-teal-400">Journey</span>
        </h2>

        <div className="relative border-l-2 border-teal-500 ml-6 pl-8 space-y-12">
          {timeline.map((item, index) => (
            <div
              key={index}
              className="relative group transition-all duration-500 hover:translate-x-2"
            >
              {/* glowing dot */}
              <span className="absolute -left-[14px] top-1 flex h-5 w-5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75 group-hover:scale-125 transition-transform duration-500"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-teal-500 shadow-[0_0_15px_rgba(45,212,191,0.8)]"></span>
              </span>

              {/* icon bubble */}
              <div className="absolute -left-16 top-0 bg-gray-800 border border-teal-500 p-3 rounded-full shadow-[0_0_15px_rgba(45,212,191,0.5)] group-hover:rotate-6 transition-transform duration-500">
                <div className="text-teal-400 text-xl">{item.icon}</div>
              </div>

              {/* content */}
              <div className="bg-gray-800/40 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 hover:border-teal-400/50 hover:shadow-[0_0_25px_rgba(45,212,191,0.3)] transition-all duration-500">
                <h3 className="text-2xl font-semibold text-white group-hover:text-teal-400 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm mb-2">{item.date}</p>
                <p className="text-gray-300 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
