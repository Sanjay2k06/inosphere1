import React from 'react';
import { Github, Instagram, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-[#D4AF73]/20 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          {/* Logo & Name */}
          <div className="flex items-center space-x-3">
            <img
              src="https://customer-assets.emergentagent.com/job_5c13a339-54cf-4bcd-b756-1e8ef8c0e03e/artifacts/ri9x9s1j_image.png"
              alt="Inosphere"
              className="w-10 h-10 object-contain"
            />
            <div>
              <span className="text-[#D4AF73] text-xl font-bold tracking-wide block">INOSPHERE</span>
              <span className="text-white/50 text-xs">The World of Innovation</span>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-white/70 flex items-center justify-center space-x-2">
              <span>© {currentYear} Inosphere. All rights reserved.</span>
              <span className="hidden md:inline">•</span>
              <span className="flex items-center space-x-1">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-[#D4AF73] fill-current" />
              </span>
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/Sanjay2k06"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-[#D4AF73]/10 rounded-full flex items-center justify-center hover:bg-[#D4AF73]/20 transition-colors group"
            >
              <Github className="w-5 h-5 text-[#D4AF73] group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://instagram.com/tech_lifter__"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-[#D4AF73]/10 rounded-full flex items-center justify-center hover:bg-[#D4AF73]/20 transition-colors group"
            >
              <Instagram className="w-5 h-5 text-[#D4AF73] group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="mt-8 pt-8 border-t border-[#D4AF73]/10 text-center">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/60">
            <a href="#home" className="hover:text-[#D4AF73] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#D4AF73] transition-colors">About</a>
            <a href="#services" className="hover:text-[#D4AF73] transition-colors">Services</a>
            <a href="#projects" className="hover:text-[#D4AF73] transition-colors">Work</a>
            <a href="#contact" className="hover:text-[#D4AF73] transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;