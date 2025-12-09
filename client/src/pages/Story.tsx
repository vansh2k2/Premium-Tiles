import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Marquee } from '@/components/Marquee';
import { Footer } from '@/components/Footer';
import { Timeline } from '@/components/Timeline';
import { ParallaxSection } from '@/components/ParallaxSection';
import { Target, Eye, Heart, Leaf, Users } from 'lucide-react';
import livingRoom from '@assets/generated_images/luxury_white_marble_living_room.png';
import eco from '@assets/generated_images/eco_friendly_tile_manufacturing.png';
import architect from '@assets/generated_images/architect_portrait.png';

export default function Story() {
  return (
    <div className="min-h-screen bg-white">
      <Marquee />
      <Navbar />

      <ParallaxSection 
        image={livingRoom} 
        title="OUR STORY" 
        subtitle="A legacy of design, innovation, and an unwavering commitment to quality."
        height="h-[60vh]"
      />

      {/* Vision Mission Values */}
      <section className="py-24 px-6 md:px-12 bg-white relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            className="bg-white p-10 shadow-xl rounded-sm border-t-4 border-[#0B2C4D]"
            whileHover={{ y: -10 }}
          >
            <div className="w-12 h-12 bg-[#F5F1EA] rounded-full flex items-center justify-center mb-6">
              <Eye className="w-6 h-6 text-[#0B2C4D]" />
            </div>
            <h3 className="text-2xl font-display font-bold text-[#0B2C4D] mb-4">Our Vision</h3>
            <p className="text-gray-500 leading-relaxed">
              To be the world's most trusted curator of premium surfaces, setting global benchmarks for design and innovation.
            </p>
          </motion.div>

          <motion.div 
            className="bg-white p-10 shadow-xl rounded-sm border-t-4 border-[#C5A47E]"
            whileHover={{ y: -10 }}
          >
            <div className="w-12 h-12 bg-[#F5F1EA] rounded-full flex items-center justify-center mb-6">
              <Target className="w-6 h-6 text-[#0B2C4D]" />
            </div>
            <h3 className="text-2xl font-display font-bold text-[#0B2C4D] mb-4">Our Mission</h3>
            <p className="text-gray-500 leading-relaxed">
              To transform spaces through exceptional products, sustainable practices, and unparalleled customer service.
            </p>
          </motion.div>

          <motion.div 
            className="bg-white p-10 shadow-xl rounded-sm border-t-4 border-[#0B2C4D]"
            whileHover={{ y: -10 }}
          >
            <div className="w-12 h-12 bg-[#F5F1EA] rounded-full flex items-center justify-center mb-6">
              <Heart className="w-6 h-6 text-[#0B2C4D]" />
            </div>
            <h3 className="text-2xl font-display font-bold text-[#0B2C4D] mb-4">Our Values</h3>
            <p className="text-gray-500 leading-relaxed">
              Integrity in sourcing, excellence in craftsmanship, and a passion for creating beautiful environments.
            </p>
          </motion.div>
        </div>
      </section>

      <Timeline />
      
      {/* Sustainability */}
      <section className="py-24 bg-[#F5F1EA] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
           >
              <div className="flex items-center gap-4 mb-6">
                <Leaf className="w-8 h-8 text-[#0B2C4D]" />
                <h2 className="text-4xl font-display font-bold text-[#0B2C4D]">Sustainable Future</h2>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We believe that luxury shouldn't cost the earth. Our manufacturing processes are optimized to reduce water usage by 40% and we use 100% recyclable packaging.
              </p>
              <ul className="space-y-3 mb-8">
                 <li className="flex items-center gap-3 text-gray-600"><div className="w-2 h-2 bg-[#0B2C4D] rounded-full" /> Zero Waste Manufacturing</li>
                 <li className="flex items-center gap-3 text-gray-600"><div className="w-2 h-2 bg-[#0B2C4D] rounded-full" /> Solar Powered Facilities</li>
                 <li className="flex items-center gap-3 text-gray-600"><div className="w-2 h-2 bg-[#0B2C4D] rounded-full" /> Recycled Materials Integration</li>
              </ul>
           </motion.div>
           <motion.div
             className="relative aspect-video rounded-xl overflow-hidden shadow-2xl"
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
           >
              <img src={eco} alt="Sustainable Factory" className="w-full h-full object-cover" />
           </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 md:px-12 bg-white">
         <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-display font-bold text-[#0B2C4D] mb-16 text-center">Meet The Curators</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               {[1, 2, 3].map((_, idx) => (
                 <motion.div
                    key={idx}
                    className="text-center group"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.2 }}
                 >
                    <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-6 border-4 border-gray-100 group-hover:border-[#C5A47E] transition-colors">
                       <img src={architect} alt="Team Member" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0B2C4D]">Alex Morgan</h3>
                    <p className="text-[#C5A47E] text-sm font-bold uppercase tracking-widest">Head of Design</p>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
