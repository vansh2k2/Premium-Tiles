import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Marquee } from '@/components/Marquee';
import { Footer } from '@/components/Footer';
import { ParallaxSection } from '@/components/ParallaxSection';
import { ArrowRight, Quote } from 'lucide-react';
import livingRoom from '@assets/generated_images/luxury_white_marble_living_room.png';
import bathroom from '@assets/generated_images/dark_navy_bathroom_tiles.png';
import lobby from '@assets/generated_images/beige_stone_lobby.png';
import studio from '@assets/generated_images/design_studio_interior.png';

export default function Curated() {
  const projects = [
    { title: "The Grand Hyatt Lobby", location: "Dubai, UAE", image: lobby, size: "large" },
    { title: "Private Residence", location: "London, UK", image: livingRoom, size: "small" },
    { title: "Azure Spa & Resort", location: "Maldives", image: bathroom, size: "small" },
    { title: "Modern Penthouse", location: "New York, USA", image: livingRoom, size: "large" },
    { title: "Minimalist Studio", location: "Berlin, Germany", image: bathroom, size: "small" },
    { title: "Corporate HQ", location: "Singapore", image: lobby, size: "small" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Marquee />
      <Navbar />

      <div className="pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.h1 
          className="text-6xl md:text-8xl font-display font-bold text-[#0B2C4D] mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Curated Works
        </motion.h1>
        <motion.p 
          className="text-xl text-gray-500 max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          A showcase of architectural excellence. Where our surfaces meet visionary design.
        </motion.p>
      </div>
      
      <ParallaxSection image={studio} height="h-[40vh]" />

      {/* Design Philosophy */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
            <Quote className="w-12 h-12 text-[#C5A47E] mx-auto mb-8 opacity-50" />
            <motion.h2 
               className="text-3xl md:text-4xl font-display font-bold text-[#0B2C4D] leading-relaxed italic"
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
            >
               "We believe that a surface is not just a background, but the foundation of an atmosphere. It dictates light, sound, and feeling."
            </motion.h2>
        </div>
      </section>

      {/* Design Journal */}
      <section className="bg-[#F5F1EA] py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto mb-16">
          <h2 className="text-3xl font-display font-bold text-[#0B2C4D] mb-8">Design Journal</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              className="group bg-white p-8 hover:shadow-xl transition-shadow duration-500"
              whileHover={{ y: -5 }}
            >
              <div className="h-64 bg-[#0B2C4D] mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
              </div>
              <span className="text-xs font-bold text-[#C5A47E] uppercase tracking-widest">Trend Report</span>
              <h3 className="text-2xl font-display font-bold text-[#0B2C4D] mt-2 mb-4">The Return of Navy Blue</h3>
              <p className="text-gray-500 mb-6">How deep blue hues are redefining modern luxury interiors.</p>
              <a href="#" className="flex items-center text-[#0B2C4D] font-bold text-sm uppercase tracking-wide group-hover:text-[#C5A47E] transition-colors">
                Read Article <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </motion.div>

            <motion.div 
              className="group bg-white p-8 hover:shadow-xl transition-shadow duration-500"
              whileHover={{ y: -5 }}
            >
              <div className="h-64 bg-[#E5E5E5] mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
              </div>
              <span className="text-xs font-bold text-[#C5A47E] uppercase tracking-widest">Material Focus</span>
              <h3 className="text-2xl font-display font-bold text-[#0B2C4D] mt-2 mb-4">Textured Stone Finishes</h3>
              <p className="text-gray-500 mb-6">Bringing the outdoors in with tactile, natural surfaces.</p>
              <a href="#" className="flex items-center text-[#0B2C4D] font-bold text-sm uppercase tracking-wide group-hover:text-[#C5A47E] transition-colors">
                Read Article <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <h2 className="text-3xl font-display font-bold text-[#0B2C4D] mb-12">Project Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className={`relative group overflow-hidden cursor-pointer ${project.size === 'large' ? 'md:row-span-2' : ''}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <div className={`w-full ${project.size === 'large' ? 'h-[600px]' : 'h-[350px]'} relative shine-effect`}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2C4D]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-[#C5A47E] text-xs font-bold uppercase tracking-widest">{project.location}</span>
                  <h3 className="text-2xl font-display font-bold text-white mt-1">{project.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
