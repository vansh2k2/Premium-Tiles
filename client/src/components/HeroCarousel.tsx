import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import livingRoom from '@assets/generated_images/luxury_white_marble_living_room.png';
import bathroom from '@assets/generated_images/dark_navy_bathroom_tiles.png';
import lobby from '@assets/generated_images/beige_stone_lobby.png';

const slides = [
  {
    id: 1,
    image: livingRoom,
    title: "Elevate Every Surface",
    subtitle: "Imported luxury tiles with 3D depth and timeless finishes.",
    color: "text-white"
  },
  {
    id: 2,
    image: bathroom,
    title: "Modern Blue Series",
    subtitle: "Deep navy hues for bold, contemporary interiors.",
    color: "text-white"
  },
  {
    id: 3,
    image: lobby,
    title: "Beige & Stone Classics",
    subtitle: "Soft textures for warm, minimal spaces.",
    color: "text-[#0B2C4D]"
  }
];

export const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000); // Changed to 5s for better readability
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gray-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <img
            src={slides[current].image}
            alt={slides[current].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex items-center justify-center z-10 px-6">
        <div className="text-center max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div key={current}>
              <motion.h1
                className={`text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6 ${slides[current].color}`}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              >
                {slides[current].title}
              </motion.h1>
              <motion.p
                className={`text-lg md:text-2xl font-light tracking-wide ${slides[current].color}`}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              >
                {slides[current].subtitle}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-12 left-0 right-0 z-20 flex items-center justify-center space-x-8">
        <button 
          onClick={prevSlide}
          className="p-2 rounded-full border border-white/30 text-white hover:bg-white hover:text-[#0B2C4D] transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex space-x-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1 transition-all duration-300 ${
                idx === current ? 'w-12 bg-white' : 'w-4 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button 
          onClick={nextSlide}
          className="p-2 rounded-full border border-white/30 text-white hover:bg-white hover:text-[#0B2C4D] transition-all"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};
