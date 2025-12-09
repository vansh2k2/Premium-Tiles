import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Marquee } from '@/components/Marquee';
import { Footer } from '@/components/Footer';
import { HeroCarousel } from '@/components/HeroCarousel';
import { TileCard } from '@/components/TileCard';
import { PartnerMarquee } from '@/components/PartnerMarquee';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import livingRoom from '@assets/generated_images/luxury_white_marble_living_room.png';
import bathroom from '@assets/generated_images/dark_navy_bathroom_tiles.png';
import lobby from '@assets/generated_images/beige_stone_lobby.png';
import marble from '@assets/generated_images/white_marble_texture.png';

export default function Home() {
  const newArrivals = [
    { name: "Azure Marble", category: "Polished", size: "600x1200mm", image: marble },
    { name: "Midnight Matte", category: "Matt", size: "600x600mm", image: bathroom },
    { name: "Sand Stone", category: "Textured", size: "800x1600mm", image: lobby },
    { name: "Royal Decor", category: "Wall", size: "300x600mm", image: livingRoom },
  ];

  const categories = [
    { name: "Marble", color: "bg-gray-100" },
    { name: "Stone", color: "bg-stone-100" },
    { name: "Wood", color: "bg-orange-50" },
    { name: "Concrete", color: "bg-gray-200" },
    { name: "Mosaic", color: "bg-blue-50" },
    { name: "3D Decor", color: "bg-indigo-50" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Marquee />
      <Navbar />
      
      <HeroCarousel />

      {/* New Arrivals */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-[#0B2C4D] mb-4">New Arrivals</h2>
              <p className="text-gray-500 max-w-lg">Discover our latest additions, curated from the finest quarries and kilns around the globe.</p>
            </div>
            <Button variant="outline" className="hidden md:flex border-[#0B2C4D] text-[#0B2C4D] hover:bg-[#0B2C4D] hover:text-white transition-all uppercase tracking-widest text-xs font-bold py-6 px-8 rounded-full">
              View All Products
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {newArrivals.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <TileCard {...item} />
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 md:hidden flex justify-center">
            <Button variant="outline" className="border-[#0B2C4D] text-[#0B2C4D] hover:bg-[#0B2C4D] hover:text-white transition-all uppercase tracking-widest text-xs font-bold py-6 px-8 rounded-full">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* The Modenity Collection */}
      <section className="py-24 bg-[#F5F1EA]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[#0B2C4D] mb-4">The Modenity Collection</h2>
            <p className="text-gray-500">Explore our comprehensive range of premium surfaces.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                className={`${cat.color} aspect-square flex items-center justify-center p-6 cursor-pointer group relative overflow-hidden`}
                whileHover={{ scale: 0.95, rotate: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                <h3 className="text-xl font-display font-bold text-[#0B2C4D] z-10">{cat.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 px-6 md:px-12 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <motion.div 
              className="relative aspect-[4/3] rounded-sm overflow-hidden"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img src={livingRoom} alt="Interior Design" className="w-full h-full object-cover" />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-[#0B2C4D] -z-10" />
            </motion.div>
          </div>
          
          <div className="order-1 lg:order-2">
            <motion.h2 
              className="text-4xl md:text-6xl font-display font-bold text-[#0B2C4D] mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              Design Integrity. <br />
              <span className="text-gray-300">Global Sourcing.</span>
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-500 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              We travel the world to find surfaces that tell a story. From Italian marble quarries to Spanish ceramic ateliers, Modenity brings you the finest selection of premium tiles and surfaces.
            </motion.p>
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button className="bg-[#0B2C4D] text-white hover:bg-[#1a4c7e] py-6 px-8 rounded-full uppercase tracking-widest text-xs font-bold flex items-center gap-2">
                Read Our Story <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <PartnerMarquee />
      <Footer />
    </div>
  );
}
