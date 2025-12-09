import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Marquee } from '@/components/Marquee';
import { Footer } from '@/components/Footer';
import { Timeline } from '@/components/Timeline';
import { Target, Eye, Heart } from 'lucide-react';
import livingRoom from '@assets/generated_images/luxury_white_marble_living_room.png';

export default function Story() {
  return (
    <div className="min-h-screen bg-white">
      <Marquee />
      <Navbar />

      {/* Hero */}
      <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={livingRoom} alt="Story Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#0B2C4D]/80" />
        </div>
        <div className="relative z-10 text-center max-w-4xl px-6">
          <motion.h1 
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            OUR STORY
          </motion.h1>
          <motion.p 
            className="text-xl text-white/80 font-light"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            A legacy of design, innovation, and an unwavering commitment to quality.
          </motion.p>
        </div>
      </div>

      {/* Vision Mission Values */}
      <section className="py-24 px-6 md:px-12 bg-white -mt-20 relative z-20">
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

      <Footer />
    </div>
  );
}
