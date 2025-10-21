import React from 'react';

const skills = [
  { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-16 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-gray-200 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex justify-center mb-16 relative">
          <h2 className="text-5xl font-extrabold text-teal-400 relative z-10 text-center">
            My Skills
          </h2>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-teal-400 rounded-full mt-2"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center hover:scale-105 hover:shadow-teal-400/50 transition-all duration-500"
            >
              <div className="w-20 h-20 flex items-center justify-center mb-4 relative">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
