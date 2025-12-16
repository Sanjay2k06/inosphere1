import React from 'react';
import { Target, Lightbulb, Rocket } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#D4AF73,transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[#C9A25D] text-sm font-medium tracking-[0.3em] uppercase">About Inosphere</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Where Curiosity Turns Into <span className="text-[#D4AF73]">Creation</span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <p className="text-white/70 text-lg leading-relaxed">
              Inosphere began as a shared curiosity among engineering minds and evolved into a mission to explore emerging technologies and transform ideas into meaningful digital products.
            </p>
            <p className="text-white/70 text-lg leading-relaxed">
              We work at the intersection of technology, design, and problem-solving—crafting digital experiences that are clean, functional, and future-ready.
            </p>
            <p className="text-white/70 text-lg leading-relaxed">
              This is more than a student initiative—it's the foundation of a growing tech-driven creative studio.
            </p>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#D4AF73]/20">
              <img
                src="https://images.unsplash.com/photo-1627645835237-0743e52b991f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwzfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neXxlbnwwfHx8fDE3NjU4Njg0OTF8MA&ixlib=rb-4.1.0&q=85"
                alt="Innovation"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Purpose, Vision, Mission */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="group bg-gradient-to-br from-[#1a1510] to-black border border-[#D4AF73]/20 rounded-2xl p-8 hover:border-[#D4AF73]/50 transition-all duration-300 hover:-translate-y-2">
            <div className="w-14 h-14 bg-[#D4AF73]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#D4AF73]/20 transition-colors">
              <Target className="w-7 h-7 text-[#D4AF73]" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Purpose</h3>
            <p className="text-white/70 leading-relaxed">
              To learn relentlessly, build intelligently, and create solutions that matter.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-[#1a1510] to-black border border-[#D4AF73]/20 rounded-2xl p-8 hover:border-[#D4AF73]/50 transition-all duration-300 hover:-translate-y-2">
            <div className="w-14 h-14 bg-[#D4AF73]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#D4AF73]/20 transition-colors">
              <Lightbulb className="w-7 h-7 text-[#D4AF73]" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Vision</h3>
            <p className="text-white/70 leading-relaxed">
              To become a trusted technology studio delivering innovative and reliable digital solutions.
            </p>
          </div>

          <div className="group bg-gradient-to-br from-[#1a1510] to-black border border-[#D4AF73]/20 rounded-2xl p-8 hover:border-[#D4AF73]/50 transition-all duration-300 hover:-translate-y-2">
            <div className="w-14 h-14 bg-[#D4AF73]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#D4AF73]/20 transition-colors">
              <Rocket className="w-7 h-7 text-[#D4AF73]" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Mission</h3>
            <p className="text-white/70 leading-relaxed">
              Crafting digital experiences at the intersection of technology, design, and problem-solving.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;