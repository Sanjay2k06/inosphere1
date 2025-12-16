import React from 'react';
import { Palette, Code, CreditCard, FileText, User, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Palette,
      title: 'Web Designing',
      description: 'Clean, modern UI focused on usability and brand identity.',
      features: ['Responsive Design', 'User Experience', 'Brand Identity'],
    },
    {
      icon: Code,
      title: 'Web Development',
      description: 'Fast, functional, and scalable websites using modern technologies.',
      features: ['React & Modern JS', 'Fast Performance', 'Scalable Solutions'],
    },
    {
      icon: CreditCard,
      title: 'Visiting Card Designing',
      description: 'Professional card designs aligned with brand identity.',
      features: ['10+ Designs', 'Print Ready', 'Custom Branding'],
      badge: '10+ Completed',
    },
    {
      icon: FileText,
      title: 'Pamphlet Designing',
      description: 'Creative marketing pamphlets and flyers.',
      features: ['Marketing Focus', 'Eye-catching', 'Professional'],
    },
    {
      icon: User,
      title: 'Portfolio Websites',
      description: 'High-impact personal and professional portfolios.',
      features: ['Custom Design', 'SEO Optimized', 'Fast Loading'],
    },
  ];

  const whyChoose = [
    'Clean & modern design approach',
    'Strong attention to detail',
    'Client-focused workflow',
    'On-time delivery',
    'Continuous learning mindset',
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-black to-[#0a0805] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[#C9A25D] text-sm font-medium tracking-[0.3em] uppercase">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Our <span className="text-[#D4AF73]">Services</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            From design to development, we deliver complete digital solutions tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-[#1a1510] to-black border border-[#D4AF73]/20 rounded-2xl p-8 hover:border-[#D4AF73]/60 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Spotlight Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#D4AF73]/10 via-transparent to-transparent"></div>
                </div>

                <div className="relative z-10">
                  {service.badge && (
                    <div className="absolute top-0 right-0 bg-[#D4AF73] text-black text-xs font-bold px-3 py-1 rounded-full">
                      {service.badge}
                    </div>
                  )}

                  <div className="w-16 h-16 bg-[#D4AF73]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#D4AF73]/20 transition-colors">
                    <Icon className="w-8 h-8 text-[#D4AF73]" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#D4AF73] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-white/70 mb-6 leading-relaxed">{service.description}</p>

                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-white/60 text-sm">
                        <CheckCircle className="w-4 h-4 text-[#C9A25D] mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Why Choose Us */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-white text-center mb-10">
            Why Choose <span className="text-[#D4AF73]">Inosphere</span>?
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {whyChoose.map((reason, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-[#1a1510]/50 border border-[#D4AF73]/20 rounded-xl p-4 hover:border-[#D4AF73]/50 transition-all duration-300"
              >
                <div className="w-10 h-10 bg-[#D4AF73]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-[#D4AF73]" />
                </div>
                <span className="text-white/80 font-medium">{reason}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;