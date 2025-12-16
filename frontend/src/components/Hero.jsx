import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import CursorRobot from './CursorRobot';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = 'The World of Innovation';
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-[#1a1510]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF73] rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#C9A25D] rounded-full blur-[120px] animate-pulse delay-1000"></div>
        </div>
      </div>

      {/* Cursor Robot */}
      <CursorRobot />

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-[#D4AF73]/10 border border-[#D4AF73]/30 rounded-full px-6 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-[#D4AF73]" />
            <span className="text-[#D4AF73] text-sm font-medium tracking-wide">Creative Web & Design Studio</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in-up">
            <span className="text-white">INO</span>
            <span className="text-[#D4AF73]">SPHERE</span>
          </h1>

          <div className="h-12 mb-8">
            <p className="text-[#C9A25D] text-2xl md:text-3xl font-light tracking-wide">
              {text}
              <span className="animate-blink">|</span>
            </p>
          </div>

          <p className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
            We design and build modern, fast, and user-focused digital experiences
            that transform ideas into powerful online solutions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="group bg-[#D4AF73] text-black px-8 py-4 rounded-full font-medium hover:bg-[#C9A25D] transition-all duration-300 hover:scale-105 flex items-center space-x-2 text-base tracking-wide"
            >
              <span>View Our Work</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="group border-2 border-[#D4AF73] text-[#D4AF73] px-8 py-4 rounded-full font-medium hover:bg-[#D4AF73] hover:text-black transition-all duration-300 hover:scale-105 flex items-center space-x-2 text-base tracking-wide"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#D4AF73] rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-[#D4AF73] rounded-full animate-scroll"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;