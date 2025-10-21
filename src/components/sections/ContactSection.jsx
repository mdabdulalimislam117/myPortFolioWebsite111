import React from "react";
import { Mail, Phone } from "lucide-react";

const ContactSection = () => {
  const contacts = [
    {
      icon: <Phone />,
      label: "Phone",
      value: "01620823991",
    },
    {
      icon: <Mail />,
      label: "Email",
      value: "mdabdulalimislam117@gmail.com",
    },
  ];

  return (
    <section
      id="contact"
      className="py-28 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 text-white"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
          Connect <span className="text-teal-400">With Me</span>
        </h1>
        <h3 className="text-lg md:text-2xl text-gray-300 mb-20">
          Let’s Build Something Amazing Together ✨
        </h3>

        {/* Contact Cards */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-12">
          {contacts.map((contact, index) => (
            <div
              key={index}
              className="relative group w-72 md:w-80 p-10 rounded-3xl bg-gray-800/20 backdrop-blur-md border border-gray-700 shadow-lg hover:shadow-[0_0_35px_rgba(45,212,191,0.5)] hover:-translate-y-3 transition-all duration-500"
            >
              {/* Neon Glow Border */}
              <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>

              {/* Icon */}
              <div className="relative z-10 mx-auto w-16 h-16 mb-5 flex items-center justify-center rounded-full bg-gray-900 shadow-md group-hover:scale-110 transition-transform duration-500">
                <span className="text-teal-400 text-2xl">{contact.icon}</span>
              </div>

              {/* Label & Value */}
              <div className="relative z-10 text-center">
                <p className="text-sm text-teal-400 uppercase tracking-wider mb-2">
                  {contact.label}
                </p>
                <p className="text-lg md:text-xl font-semibold text-white break-words">
                  {contact.value}
                </p>
              </div>

              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-teal-400/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="mt-24 text-gray-400 text-sm">
          © 2025 Alim — All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
