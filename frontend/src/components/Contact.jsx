import React from 'react';
import { Phone, Mail, MapPin, Github, Instagram } from 'lucide-react';
import FooterRobot from './FooterRobot';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-black to-[#0a0805] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[#C9A25D] text-sm font-medium tracking-[0.3em] uppercase">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Let's <span className="text-[#D4AF73]">Connect</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Ready to start your project? Reach out and let's create something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="group bg-gradient-to-br from-[#1a1510] to-black border border-[#D4AF73]/20 rounded-2xl p-8 hover:border-[#D4AF73]/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#D4AF73]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#D4AF73]" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Phone</h4>
                    <a href="tel:7200809026" className="text-white/70 hover:text-[#D4AF73] transition-colors">
                      7200809026
                    </a>
                    <span className="text-white/50"> / </span>
                    <a href="tel:6385694926" className="text-white/70 hover:text-[#D4AF73] transition-colors">
                      6385694926
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#D4AF73]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#D4AF73]" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Location</h4>
                    <a
                      href="https://www.google.com/maps/place/InoSphere/@12.9340156,80.2469268,17z/data=!3m1!4b1!4m6!3m5!1s0x3a525d006518bf19:0x88a9fea14443d4d6!8m2!3d12.9340156!4d80.2469268!16s%2Fg%2F11ysg7qm6f?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/70 hover:text-[#D4AF73] transition-colors"
                    >
                      Inosphere Studio
                      <br />
                      View on Google Maps
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#D4AF73]/20">
                  <h4 className="text-white font-semibold mb-4">Follow Us</h4>
                  <div className="flex space-x-4">
                    <a
                      href="https://github.com/Sanjay2k06"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#D4AF73]/10 rounded-full flex items-center justify-center hover:bg-[#D4AF73]/20 transition-colors group"
                    >
                      <Github className="w-6 h-6 text-[#D4AF73] group-hover:scale-110 transition-transform" />
                    </a>
                    <a
                      href="https://instagram.com/tech_lifter__"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#D4AF73]/10 rounded-full flex items-center justify-center hover:bg-[#D4AF73]/20 transition-colors group"
                    >
                      <Instagram className="w-6 h-6 text-[#D4AF73] group-hover:scale-110 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="relative h-[500px] rounded-2xl overflow-hidden border border-[#D4AF73]/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.3840820892845!2d80.24469267507648!3d12.934015587383824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d006518bf19%3A0x88a9fea14443d4d6!2sInoSphere!5e0!3m2!1sen!2sin!4v1704234567890!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Inosphere Location"
            ></iframe>
          </div>
        </div>

        {/* Footer Robot */}
        <FooterRobot />
      </div>
    </section>
  );
};

export default Contact;