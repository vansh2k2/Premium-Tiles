import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Newsletter = () => {
  return (
    <section className="py-32 px-6 bg-[#0B2C4D] relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/2 -left-1/4 w-[800px] h-[800px] border border-white/5 rounded-full"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-1/2 -right-1/4 w-[600px] h-[600px] border border-white/5 rounded-full"
      />

      <div className="container mx-auto max-w-4xl relative z-10 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#C5A47E] font-bold uppercase tracking-widest text-sm mb-4 block"
        >
          Stay Inspired
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-display font-bold text-white mb-8"
        >
          Join The Design Collective
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/60 text-lg mb-10 max-w-2xl mx-auto"
        >
          Be the first to know about new collection drops, architectural trends, and exclusive design events.
        </motion.p>

        <motion.form 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input 
            type="email" 
            placeholder="Enter your email address" 
            className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#C5A47E] backdrop-blur-sm"
          />
          <button className="px-8 py-4 bg-[#C5A47E] text-[#0B2C4D] font-bold uppercase tracking-widest rounded-full hover:bg-white transition-colors flex items-center justify-center gap-2">
            Subscribe <ArrowRight className="w-4 h-4" />
          </button>
        </motion.form>
      </div>
    </section>
  );
};
