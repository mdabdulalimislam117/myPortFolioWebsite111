 import React, { useState, useEffect } from 'react';

const HomeSection = () => {
  const phrases = ['responsive interfaces', 'interactive components', 'pixel-perfect layouts'];
  const [typedText, setTypedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [forward, setForward] = useState(true);

  // Slide-in state
  const [slideIn, setSlideIn] = useState(false);

  useEffect(() => {
    setSlideIn(true); // Trigger slide-in on mount
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const current = phrases[phraseIndex];
      if (forward) {
        if (charIndex < current.length) {
          setTypedText(current.slice(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          setForward(false);
        }
      } else {
        if (charIndex > 0) {
          setTypedText(current.slice(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          setForward(true);
          setPhraseIndex((phraseIndex + 1) % phrases.length);
        }
      }
    }, 100);
    return () => clearInterval(interval);
  }, [charIndex, forward, phraseIndex, phrases]);

  return (
    <section id="home" className="grid md:grid-cols-2 gap-8 items-center min-h-[80vh] pt-[157px] px-4 bg-gray-800">
      {/* Left Column */}
      <div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Hello, I’m <span className="text-teal-400">Alim</span></h1>
        <p className="text-xl mb-4 text-white">I build <span className="font-bold text-teal-400">{typedText}</span></p>
        <div className="flex gap-4">
          <a href="#projects" className="bg-teal-400 text-gray-900 px-4 py-2 rounded font-semibold hover:bg-teal-500">See Projects</a>
          <a href="#contact" className="border border-gray-400 px-4 py-2 rounded hover:bg-gray-700 text-white">Hire Me</a>
        </div>
      </div>

      {/* Right Column - Programmer Style Hero Card with Slide-in */}
      <div
        className={`relative group w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 mx-auto
          transition-transform duration-7000 ease-out
          ${slideIn ? 'translate-x-0 opacity-100' : '-translate-x-90 opacity-0'}`}
      >
        {/* Outer neon-ish glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-teal-400 via-purple-500 to-blue-500 opacity-30 blur-2xl animate-pulse"></div>

        {/* Main container */}
        <div className="relative bg-gray-900 rounded-2xl shadow-2xl p-2 flex items-center justify-center transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1">
          <img
            src="/alim.jpg"
            alt="Alim"
            className="w-full h-full object-cover rounded-xl border-4 border-teal-400 shadow-lg"
          />
        </div>

        {/* Optional code overlay */}
         
      </div>

    </section>
  );
};

export default HomeSection;
