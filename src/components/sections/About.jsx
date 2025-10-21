import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaGraduationCap,
  FaBriefcase,
} from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about" className="relative py-24 px-6 md:px-16 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-200 overflow-hidden"

    >
      {/* Glowing background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-teal-500/20 blur-[150px] rounded-full"></div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start gap-16 relative z-10">
        {/* Profile Image */}
        <div className="flex-shrink-0 relative group mx-auto md:mx-0">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500 blur-2xl opacity-30 group-hover:opacity-60 transition-all duration-500"></div>
          <div className="relative w-60 h-60 md:w-80 md:h-80 rounded-full border-[3px] border-teal-400 overflow-hidden shadow-[0_0_40px_rgba(45,212,191,0.5)]">
            <img
              src="./alim.jpg"
              alt="Profile"
              className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="flex-1 space-y-10">
          {/* Header */}
          <div className="text-center md:text-left">
            <h2 className="text-5xl font-extrabold text-teal-400 relative inline-block">
              About Me
              <span className="absolute left-0 -bottom-2 w-0 group-hover:w-full h-[3px] bg-gradient-to-r from-teal-400 to-cyan-400 transition-all duration-700"></span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-300">
              I’m a passionate and detail-oriented{" "}
              <span className="text-teal-400 font-semibold">
                Front-End Developer
              </span>{" "}
              who loves creating modern, responsive, and elegant web interfaces.
              My focus is to deliver seamless user experiences through clean
              code and creative design.
            </p>
          </div>

          {/* Personal Info */}
          {/* Personal Info */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-teal-400/30 transition-all duration-500">
            <h3 className="text-2xl font-semibold text-teal-400 mb-4 border-b border-teal-600 pb-2">
              Personal Information
            </h3>
            <div className="grid md:grid-cols-2 gap-3 text-sm text-gray-300">

              {/* Name */}
              <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-teal-500 hover:shadow-teal-400/40 transition duration-300">
                <p className="text-white font-bold italic text-lg">
                  <span className="text-teal-400 font-semibold underline underline-offset-2 decoration-teal-500">
                    Name:
                  </span> Md. Abdul Alim
                </p>
              </div>

              {/* Father’s Name */}
              <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-teal-500 hover:shadow-teal-400/40 transition duration-300">
                <p className="text-white font-bold italic text-lg">
                  <span className="text-teal-400 font-semibold underline underline-offset-2 decoration-teal-500">
                    Father’s Name:
                  </span> Abdus Salam
                </p>
              </div>

              {/* Mother’s Name */}
              <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-teal-500 hover:shadow-teal-400/40 transition duration-300">
                <p className="text-white font-bold italic text-lg">
                  <span className="text-teal-400 font-semibold underline underline-offset-2 decoration-teal-500">
                    Mother’s Name:
                  </span> Razia Begum
                </p>
              </div>

              {/* Date of Birth */}
              <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-teal-500 hover:shadow-teal-400/40 transition duration-300">
                <p className="text-white font-bold italic text-lg">
                  <span className="text-teal-400 font-semibold underline underline-offset-2 decoration-teal-500">
                    Date of Birth:
                  </span> 29.12.1996
                </p>
              </div>

              {/* Religion */}
              <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-teal-500 hover:shadow-teal-400/40 transition duration-300">
                <p className="text-white font-bold italic text-lg">
                  <span className="text-teal-400 font-semibold underline underline-offset-2 decoration-teal-500">
                    Religion:
                  </span> Islam
                </p>
              </div>

              {/* Nationality */}
              <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-teal-500 hover:shadow-teal-400/40 transition duration-300">
                <p className="text-white font-bold italic text-lg">
                  <span className="text-teal-400 font-semibold underline underline-offset-2 decoration-teal-500">
                    Nationality:
                  </span> Bangladeshi
                </p>
              </div>

              {/* Marital Status */}
              <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-teal-500 hover:shadow-teal-400/40 transition duration-300">
                <p className="text-white font-bold italic text-lg">
                  <span className="text-teal-400 font-semibold underline underline-offset-2 decoration-teal-500">
                    Marital Status:
                  </span> Unmarried
                </p>
              </div>

              {/* Blood Group */}
              <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-teal-500 hover:shadow-teal-400/40 transition duration-300">
                <p className="text-white font-bold italic text-lg">
                  <span className="text-teal-400 font-semibold underline underline-offset-2 decoration-teal-500">
                    Blood Group:
                  </span> O+ (Positive)
                </p>
              </div>

              {/* Address (Full width) */}
              <div className="bg-gray-800 p-4 rounded-xl shadow-lg border border-teal-500 hover:shadow-teal-400/40 transition duration-300 md:col-span-2">
                <p className="text-white font-bold italic text-lg">
                  <span className="text-teal-400 font-semibold underline underline-offset-2 decoration-teal-500">
                    Address:
                  </span> 1206, North Kafrul, Dhaka Cantonment, Dhaka.
                </p>
              </div>
            </div>
          </div>


          {/* Education - Timeline Style */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-cyan-400/30 transition-all duration-500">
            <h3 className="text-2xl font-semibold text-teal-400 mb-8 border-b border-teal-600 pb-2">
              Academic Qualification
            </h3>

            <div className="relative border-l-2 border-teal-500 pl-8 space-y-10">

              {/* Diploma in C.S.E */}
              <div className="relative">
                {/* Timeline Dot */}
                <span className="absolute -left-[13px] top-2 w-4 h-4 rounded-full bg-teal-400 border-4 border-gray-900 shadow-[0_0_15px_rgba(45,212,191,0.7)]"></span>

                <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-teal-500 hover:shadow-teal-400/40 transition-all duration-300">
                  <h4 className="font-semibold text-white text-lg flex items-center gap-2 mb-2">
                    🎓 <span className="text-teal-400 underline underline-offset-2 decoration-teal-500">Diploma in C.S.E</span>
                  </h4>
                  <ul className="text-sm text-gray-300 ml-5 list-disc space-y-1">
                    <li><span className="text-teal-400 font-semibold">Year of Passing:</span> 2021</li>
                    <li><span className="text-teal-400 font-semibold">Institute:</span> Sherpur Polytechnic Institute</li>
                    <li><span className="text-teal-400 font-semibold">Result:</span> GPA 3.17 (out of 4)</li>
                    <li><span className="text-teal-400 font-semibold">Board:</span> BTEB</li>
                  </ul>
                </div>
              </div>

              {/* SSC (Technical) */}
              <div className="relative">
                {/* Timeline Dot */}
                <span className="absolute -left-[13px] top-2 w-4 h-4 rounded-full bg-teal-400 border-4 border-gray-900 shadow-[0_0_15px_rgba(45,212,191,0.7)]"></span>

                <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-teal-500 hover:shadow-teal-400/40 transition-all duration-300">
                  <h4 className="font-semibold text-white text-lg flex items-center gap-2 mb-2">
                    🎓 <span className="text-teal-400 underline underline-offset-2 decoration-teal-500">SSC (Technical)</span>
                  </h4>
                  <ul className="text-sm text-gray-300 ml-5 list-disc space-y-1">
                    <li><span className="text-teal-400 font-semibold">Year of Passing:</span> 2016</li>
                    <li><span className="text-teal-400 font-semibold">Institute:</span> Dhukuria Dakhil Madrasha</li>
                    <li><span className="text-teal-400 font-semibold">Result:</span> GPA 4.17 (out of 5)</li>
                    <li><span className="text-teal-400 font-semibold">Board:</span> BTEB</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>

          {/* Skills */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-teal-400/30 transition-all duration-500">
            <h3 className="text-2xl font-semibold text-teal-400 mb-4 border-b border-teal-600 pb-2">
              Skills
            </h3>
            <div className="flex flex-wrap gap-6 text-5xl justify-center md:justify-start">
              <FaHtml5 className="hover:text-orange-500 hover:scale-110 transition-transform duration-300" />
              <FaCss3Alt className="hover:text-blue-500 hover:scale-110 transition-transform duration-300" />
              <FaJsSquare className="hover:text-yellow-400 hover:scale-110 transition-transform duration-300" />
              <FaReact className="hover:text-cyan-400 hover:scale-110 transition-transform duration-300" />
            </div>
          </div>

          {/* Experience & Education */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-lg hover:shadow-teal-400/30 transition-all duration-500">
            <h3 className="text-2xl font-semibold text-teal-400 mb-8 border-b border-teal-600 pb-2">
              Experience & Education
            </h3>

            <div className="relative border-l-2 border-teal-500 pl-8 space-y-10">

              {/* Diploma in Computer Science */}
              <div className="relative group">
                {/* glowing timeline dot */}
                <span className="absolute -left-[13px] top-2 w-4 h-4 rounded-full bg-teal-400 border-4 border-gray-900 shadow-[0_0_20px_rgba(45,212,191,0.8)] group-hover:scale-125 transition-transform duration-300"></span>

                <div className="bg-gray-800 p-6 rounded-xl border border-teal-500 hover:shadow-[0_0_25px_rgba(45,212,191,0.5)] transition-all duration-500">
                  <div className="flex items-center gap-3 mb-2">
                    <FaGraduationCap className="text-teal-400 text-2xl group-hover:rotate-6 transition-transform duration-300" />
                    <h4 className="font-semibold text-white text-lg">
                      Diploma in Computer Science
                    </h4>
                  </div>
                  <p className="text-sm text-gray-400 italic">Sherpur Polytechnic Institute</p>
                  <p className="text-sm text-gray-300 mt-1">
                    Focused on <span className="text-teal-400 font-medium">programming fundamentals</span> and modern
                    front-end development techniques with a strong foundation in
                    responsive UI design.
                  </p>
                </div>
              </div>

              {/* Frontend Developer Intern */}
              <div className="relative group">
                {/* glowing timeline dot */}
                <span className="absolute -left-[13px] top-2 w-4 h-4 rounded-full bg-teal-400 border-4 border-gray-900 shadow-[0_0_20px_rgba(45,212,191,0.8)] group-hover:scale-125 transition-transform duration-300"></span>

                <div className="bg-gray-800 p-6 rounded-xl border border-teal-500 hover:shadow-[0_0_25px_rgba(45,212,191,0.5)] transition-all duration-500">
                  <div className="flex items-center gap-3 mb-2">
                    <FaBriefcase className="text-teal-400 text-2xl group-hover:rotate-6 transition-transform duration-300" />
                    <h4 className="font-semibold text-white text-lg">
                      Frontend Developer Intern
                    </h4>
                  </div>
                  <p className="text-sm text-gray-400 italic">Creative IT Institute</p>
                  <p className="text-sm text-gray-300 mt-1">
                    Built and maintained <span className="text-teal-400 font-medium">responsive React projects</span> using Tailwind CSS,
                    JavaScript, and UI/UX best practices for a seamless user experience.
                  </p>
                </div>
              </div>

            </div>
          </div>



        </div>
      </div>
    </section>
  );
};

export default About;
