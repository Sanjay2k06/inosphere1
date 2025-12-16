import React, { useEffect, useState, useRef } from 'react';
import { Award, Briefcase, Users, Clock } from 'lucide-react';

const Stats = () => {
  const [counters, setCounters] = useState([0, 0, 0, 0]);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { icon: Clock, value: 1, suffix: '+', label: 'Year of Experience', color: '#D4AF73' },
    { icon: Award, value: 10, suffix: '+', label: 'Visiting Cards Designed', color: '#C9A25D' },
    { icon: Briefcase, value: 15, suffix: '+', label: 'Projects Delivered', color: '#D4AF73' },
    { icon: Users, value: 100, suffix: '%', label: 'Client Satisfaction', color: '#C9A25D' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          stats.forEach((stat, index) => {
            let count = 0;
            const increment = stat.value / 50;
            const timer = setInterval(() => {
              count += increment;
              if (count >= stat.value) {
                count = stat.value;
                clearInterval(timer);
              }
              setCounters((prev) => {
                const newCounters = [...prev];
                newCounters[index] = Math.floor(count);
                return newCounters;
              });
            }, 30);
          });
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-[#0a0805] to-black relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF73] rounded-full blur-[150px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[#C9A25D] text-sm font-medium tracking-[0.3em] uppercase">Our Impact</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Experience & <span className="text-[#D4AF73]">Stats</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-[#D4AF73]/10 rounded-full mb-6 group-hover:bg-[#D4AF73]/20 transition-colors">
                  <Icon className="w-10 h-10 text-[#D4AF73]" />
                </div>
                <div className="text-5xl md:text-6xl font-bold mb-2" style={{ color: stat.color }}>
                  {counters[index]}{stat.suffix}
                </div>
                <div className="text-white/70 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-white/80 text-lg max-w-3xl mx-auto">
            Ready to build all types of websites with modern technologies and innovative design approaches.
            From concept to deployment, we deliver excellence at every step.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Stats;