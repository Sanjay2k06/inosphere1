import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF73] rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C9A25D] rounded-full blur-[120px] opacity-20 animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-[#D4AF73]/10 border border-[#D4AF73]/30 rounded-full px-6 py-2 mb-8">
            <MessageSquare className="w-4 h-4 text-[#D4AF73]" />
            <span className="text-[#D4AF73] text-sm font-medium tracking-wide">Let's Work Together</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Have an idea or need a
            <br />
            <span className="text-[#D4AF73]">website or design?</span>
          </h2>

          <p className="text-white/70 text-xl mb-12 max-w-2xl mx-auto">
            Let's turn it into something professional. Ready to bring your vision to life with cutting-edge design and development.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="group bg-[#D4AF73] text-black px-10 py-4 rounded-full font-bold hover:bg-[#C9A25D] transition-all duration-300 hover:scale-105 flex items-center space-x-2 text-lg"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="group border-2 border-[#D4AF73] text-[#D4AF73] px-10 py-4 rounded-full font-bold hover:bg-[#D4AF73] hover:text-black transition-all duration-300 hover:scale-105 flex items-center space-x-2 text-lg"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;