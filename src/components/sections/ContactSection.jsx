import React from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react'; // react icon (lucide-react install করতে হবে)

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Connect <span className="text-teal-400">With Me</span>
        </h1>
        <h3 className="text-xl md:text-2xl text-gray-300 mb-12">
          Let’s Build Something Amazing Together ✨
        </h3>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          {/* Phone */}
          <div className="bg-gray-800/60 p-6 rounded-2xl shadow-lg hover:shadow-teal-400/30 hover:scale-105 transition">
            <Phone className="w-10 h-10 mx-auto mb-4 text-teal-400" />
            <p className="text-2xl font-medium">01620823991</p>
          </div>

          {/* Email */}
          <div className="bg-gray-800/60 p-6 rounded-2xl shadow-lg hover:shadow-teal-400/30 hover:scale-105 transition">
            <Mail className="w-10 h-10 mx-auto mb-4 text-teal-400" />
            <p className="text-2xl font-medium">
              mdabdulalimislam117@gmail.com
            </p>
          </div>

       
        </div>

        {/* Footer Text */}
        <p className="mt-12 text-gray-400 text-sm">
          © 2025 Alim — All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
