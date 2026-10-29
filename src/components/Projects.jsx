import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { projectsData } from '../data/projects';
import { ConfettiFragments, AngularCorner } from './GeometricDecoration';

export default function Projects({ onOpenProject, onPlanEvent }) {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Exhibition', 'Corporate Gala', 'Product Launch', 'Conference', 'Brand Activation'];

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-28 sm:py-36 bg-soft-cream/40 overflow-hidden">
      <ConfettiFragments count={5} theme="terracotta" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-charcoal tracking-tight">
              Selected Experiences
            </h2>
            <p className="text-base sm:text-lg text-charcoal-500 font-normal mt-2 max-w-xl">
              A glimpse into the spaces, stories and experiences we bring to life.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-4 md:pt-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs uppercase tracking-wider font-semibold px-3 py-1.5 transition-all duration-300 border ${
                  filter === cat
                    ? 'bg-charcoal text-warm-white border-charcoal shadow-sm'
                    : 'bg-warm-white/70 text-charcoal-500 border-charcoal/10 hover:border-terracotta hover:text-terracotta'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Asymmetric / Masonry Grid */}
        <div className="grid grid-cols-12 gap-6 sm:gap-8 items-start">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => onOpenProject(project)}
              className={`${project.span} group relative cursor-pointer overflow-hidden bg-charcoal border border-charcoal/15 shadow-sm hover:shadow-2xl transition-all duration-500`}
            >
              {/* Image Container with scale on hover */}
              <div className={`relative w-full ${project.aspectRatio} overflow-hidden`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/30 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-300" />

                {/* Corner angular decorative marker */}
                <AngularCorner position="top-right" color={project.accent === 'terracotta' ? 'terracotta' : 'charcoal'} />

                {/* Category Pill Tag */}
                <div className="absolute top-5 left-5 z-20">
                  <span className="inline-block bg-warm-white/95 text-charcoal text-[10px] uppercase font-bold tracking-widest px-3 py-1 border border-charcoal/10 backdrop-blur-sm group-hover:bg-terracotta group-hover:text-white transition-colors duration-300">
                    {project.category}
                  </span>
                </div>

                {/* Interactive Expand Glyph */}
                <div className="absolute top-5 right-5 z-20 w-9 h-9 bg-charcoal/80 text-warm-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-4 h-4 text-terracotta" />
                </div>

                {/* Project Details Bottom Card */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-warm-white/70 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-terracotta" />
                    <span>{project.location}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white group-hover:text-terracotta transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-xs text-warm-white/70 line-clamp-2 font-normal leading-relaxed">
                    {project.excerpt}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA: View All Projects */}
        <div className="mt-16 text-center">
          <button
            onClick={() => onPlanEvent('Custom Portfolio Brief')}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-transparent hover:bg-charcoal/5 border border-charcoal/30 text-charcoal font-semibold text-xs uppercase tracking-architectural transition-all duration-300 hover:border-terracotta hover:text-terracotta"
          >
            <span>View All Projects</span>
            <span className="text-terracotta transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </button>
        </div>

      </div>
    </section>
  );
}
