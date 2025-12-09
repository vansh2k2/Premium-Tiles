import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Marquee } from '@/components/Marquee';
import { Footer } from '@/components/Footer';
import { FilterPanel } from '@/components/FilterPanel';
import { TileCard } from '@/components/TileCard';
import { ParallaxSection } from '@/components/ParallaxSection';
import { Newsletter } from '@/components/Newsletter';
import { ChevronDown, ChevronUp } from 'lucide-react';
import livingRoom from '@assets/generated_images/luxury_white_marble_living_room.png';
import bathroom from '@assets/generated_images/dark_navy_bathroom_tiles.png';
import lobby from '@assets/generated_images/beige_stone_lobby.png';
import marble from '@assets/generated_images/white_marble_texture.png';
import blue3d from '@assets/generated_images/blue_3d_tile_texture.png';
import concrete from '@assets/generated_images/concrete_texture_wall.png';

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

      <ParallaxSection 
        image={livingRoom} 
        title="OUR COLLECTIONS" 
        subtitle="Curated. Refined. Timeless. Explore the textures that define modern living."
        height="h-[70vh]"
      />

      {/* Featured Series Banner */}
      <section className="py-16 bg-[#F5F1EA]">
        <div className="container mx-auto px-6 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-2xl font-display font-bold text-[#0B2C4D] mb-4"
          >
            Featured: The Heritage Series
          </motion.h2>
          <p className="max-w-2xl mx-auto text-gray-500">
            A celebration of traditional craftsmanship meeting modern technology.
          </p>
        </div>
      </section>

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

      <ParallaxSection 
        image={concrete} 
        title="Material Spotlight" 
        subtitle="Discover the raw beauty of our architectural concrete series."
        height="h-[50vh]"
      />

      <Newsletter />
      <Footer />
    </div>
  );
}
