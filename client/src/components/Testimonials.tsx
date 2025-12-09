import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    text: "Modenity transformed our lobby into a masterpiece. The 3D textured tiles are simply breathtaking.",
    author: "Sarah Jenkins",
    role: "Lead Architect, Skyline Towers"
  },
  {
    text: "The quality of the marble collection is unmatched. It's rare to find such authentic veining in imported surfaces.",
    author: "David Chen",
    role: "Interior Designer"
  },
  {
    text: "Exceptional service from start to finish. The team helped us curate the perfect palette for our hotel renovation.",
    author: "Elena Rodriguez",
    role: "Director of Operations, Azure Resorts"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-24 bg-[#F5F1EA] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-display font-bold text-[#0B2C4D] mb-16 text-center"
        >
          Voices of Design
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
              className="bg-white p-10 rounded-xl shadow-sm relative border border-gray-100"
            >
              <div className="absolute top-6 right-8 text-6xl text-[#C5A47E]/20 font-serif">"</div>
              <div className="flex space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#C5A47E] fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-8 italic leading-relaxed relative z-10">"{review.text}"</p>
              <div>
                <h4 className="font-bold text-[#0B2C4D]">{review.author}</h4>
                <p className="text-xs text-[#C5A47E] uppercase tracking-widest mt-1">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
