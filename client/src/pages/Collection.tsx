import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Marquee } from '@/components/Marquee';
import { Footer } from '@/components/Footer';
import { FilterPanel } from '@/components/FilterPanel';
import { TileCard } from '@/components/TileCard';
import { ChevronDown, ChevronUp } from 'lucide-react';
import livingRoom from '@assets/generated_images/luxury_white_marble_living_room.png';
import bathroom from '@assets/generated_images/dark_navy_bathroom_tiles.png';
import lobby from '@assets/generated_images/beige_stone_lobby.png';
import marble from '@assets/generated_images/white_marble_texture.png';
import blue3d from '@assets/generated_images/blue_3d_tile_texture.png';

export default function Collection() {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const tiles = [
    { name: "Alpine Oak", category: "Wood Look", size: "200x1200mm", image: lobby },
    { name: "Carrara Mist", category: "Marble Look", size: "800x1600mm", image: marble },
    { name: "Urban Concrete", category: "Matt Finish", size: "600x600mm", image: livingRoom },
    { name: "Noir Slate", category: "Stone Look", size: "600x1200mm", image: bathroom },
    { name: "Oceanic Blue", category: "3D Textured", size: "300x900mm", image: blue3d },
    { name: "Desert Sand", category: "Outdoor", size: "600x600mm", image: lobby },
    { name: "Royal Gold", category: "High Gloss", size: "800x800mm", image: livingRoom },
    { name: "Arctic White", category: "Polished", size: "1200x2400mm", image: marble },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Marquee />
      <Navbar />

      {/* Hero */}
      <div className="relative h-[60vh] bg-gray-900 flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "mirror" }}
        >
          <img src={livingRoom} alt="Collection Hero" className="w-full h-full object-cover opacity-60" />
        </motion.div>
        <div className="relative z-10 text-center max-w-3xl px-6">
          <motion.h1 
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            OUR COLLECTIONS
          </motion.h1>
          <motion.p 
            className="text-xl text-white/80 font-light"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Curated. Refined. Timeless. Explore the textures that define modern living.
          </motion.p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-[102px] z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-center">
          <button 
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center space-x-2 text-[#0B2C4D] font-bold uppercase tracking-widest text-sm hover:text-[#C5A47E] transition-colors"
          >
            <span>Filter Collection</span>
            {filtersOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
        <FilterPanel isOpen={filtersOpen} />
      </div>

      {/* Grid */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tiles.map((tile, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <TileCard {...tile} />
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
