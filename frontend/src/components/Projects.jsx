import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      title: 'Premium Business Cards Collection',
      category: 'visiting-cards',
      image: 'https://images.unsplash.com/photo-1628891439478-c613e85af7d6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNhcmR8ZW58MHx8fHwxNzY1ODY4NDQzfDA&ixlib=rb-4.1.0&q=85',
      description: 'Elegant business card designs with modern typography and premium finishes.',
      link: '#gallery',
    },
    {
      title: 'Corporate Identity Cards',
      category: 'visiting-cards',
      image: 'https://images.unsplash.com/photo-1624567881801-a5a85867d990?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMGNhcmR8ZW58MHx8fHwxNzY1ODY4NDQzfDA&ixlib=rb-4.1.0&q=85',
      description: 'Professional business card designs with clean layouts and brand consistency.',
      link: '#gallery',
    },
    {
      title: 'Creative Studio Cards',
      category: 'visiting-cards',
      image: 'https://images.pexels.com/photos/326576/pexels-photo-326576.jpeg',
      description: 'Unique and creative business cards that make a lasting impression.',
      link: '#gallery',
    },
    {
      title: 'Modern Portfolio Website',
      category: 'websites',
      image: 'https://images.unsplash.com/photo-1707836885254-79b6e3d7b18d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwbW9ja3VwfGVufDB8fHx8MTc2NTg2ODQzOHww&ixlib=rb-4.1.0&q=85',
      description: 'Sleek portfolio website showcasing creative work with smooth animations.',
      link: '#contact',
    },
    {
      title: 'Corporate Website Design',
      category: 'websites',
      image: 'https://images.unsplash.com/photo-1481487196290-c152efe083f5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwyfHx3ZWJzaXRlJTIwbW9ja3VwfGVufDB8fHx8MTc2NTg2ODQzOHww&ixlib=rb-4.1.0&q=85',
      description: 'Professional corporate website with clean design and intuitive navigation.',
      link: '#contact',
    },
    {
      title: 'Inosphere Website',
      category: 'websites',
      image: 'https://images.unsplash.com/photo-1519222970733-f546218fa6d7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHx3ZWJzaXRlJTIwbW9ja3VwfGVufDB8fHx8MTc2NTg2ODQzOHww&ixlib=rb-4.1.0&q=85',
      description: 'This premium portfolio website showcasing our design and development skills.',
      link: '#home',
    },
    {
      title: 'Ecommerce Platform',
      category: 'ecommerce',
      image: 'https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwzfHxlY29tbWVyY2UlMjBtb2NrdXB8ZW58MHx8fHwxNzY1ODY4NDQ4fDA&ixlib=rb-4.1.0&q=85',
      description: 'Modern ecommerce website with seamless shopping experience and secure checkout.',
      link: '#contact',
    },
    {
      title: 'Online Store Design',
      category: 'ecommerce',
      image: 'https://images.unsplash.com/photo-1610502778270-c5c6f4c7d575?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwyfHxlY29tbWVyY2UlMjBtb2NrdXB8ZW58MHx8fHwxNzY1ODY4NDQ4fDA&ixlib=rb-4.1.0&q=85',
      description: 'Elegant online store with product showcase and smooth user experience.',
      link: '#contact',
    },
    {
      title: 'Marketing Pamphlet Design',
      category: 'pamphlets',
      image: 'https://images.unsplash.com/photo-1614036634955-ae5e90f9b9eb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxwcmludCUyMGRlc2lnbnxlbnwwfHx8fDE3NjU4Njg0NTR8MA&ixlib=rb-4.1.0&q=85',
      description: 'Eye-catching marketing pamphlets with compelling design and clear messaging.',
      link: '#gallery',
    },
    {
      title: 'Event Flyer Collection',
      category: 'pamphlets',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwyfHxwcmludCUyMGRlc2lnbnxlbnwwfHx8fDE3NjU4Njg0NTR8MA&ixlib=rb-4.1.0&q=85',
      description: 'Creative event flyers and pamphlets that capture attention and drive engagement.',
      link: '#gallery',
    },
  ];

  const filters = [
    { id: 'all', label: 'All Work' },
    { id: 'visiting-cards', label: 'Visiting Cards' },
    { id: 'websites', label: 'Websites' },
    { id: 'ecommerce', label: 'Ecommerce' },
    { id: 'pamphlets', label: 'Pamphlets' },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-[#C9A25D] text-sm font-medium tracking-[0.3em] uppercase">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Featured <span className="text-[#D4AF73]">Work</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Explore our complete work showcasing design excellence and technical expertise.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-[#D4AF73] text-black'
                  : 'bg-[#1a1510] text-white/70 border border-[#D4AF73]/20 hover:border-[#D4AF73]/50'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-[#1a1510] rounded-2xl overflow-hidden border border-[#D4AF73]/20 hover:border-[#D4AF73]/60 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 bg-[#D4AF73] rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
                    <ExternalLink className="w-6 h-6 text-black" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-[#C9A25D] text-xs font-medium tracking-wider uppercase">
                  {filters.find((f) => f.id === project.category)?.label}
                </span>
                <h3 className="text-xl font-bold text-white mt-2 mb-3 group-hover:text-[#D4AF73] transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;