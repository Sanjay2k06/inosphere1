import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        scrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img
            src="https://customer-assets.emergentagent.com/job_5c13a339-54cf-4bcd-b756-1e8ef8c0e03e/artifacts/ri9x9s1j_image.png"
            alt="Inosphere"
            className="w-12 h-12 object-contain"
          />
          <span className="text-[#D4AF73] text-2xl font-bold tracking-wide">INOSPHERE</span>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-white hover:text-[#D4AF73] transition-colors duration-200 text-sm font-medium tracking-wide"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-block bg-[#D4AF73] text-black px-6 py-2.5 rounded-full font-medium hover:bg-[#C9A25D] transition-all duration-300 hover:scale-105 text-sm tracking-wide"
        >
          Start a Project
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md mt-4 py-6 px-6">
          <ul className="space-y-4">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="block text-white hover:text-[#D4AF73] transition-colors duration-200 text-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="block bg-[#D4AF73] text-black px-6 py-3 rounded-full font-medium text-center hover:bg-[#C9A25D] transition-all duration-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                Start a Project
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;