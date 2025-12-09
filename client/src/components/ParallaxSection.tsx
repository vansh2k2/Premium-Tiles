import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxSectionProps {
  image: string;
  title?: string;
  subtitle?: string;
  height?: string;
}

export const ParallaxSection = ({ image, title, subtitle, height = "h-[60vh]" }: ParallaxSectionProps) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div ref={ref} className={`relative ${height} overflow-hidden flex items-center justify-center`}>
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-[120%]"
      >
        <img src={image} alt="Parallax Background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>
      
      {(title || subtitle) && (
        <motion.div 
          style={{ opacity }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          {title && (
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 tracking-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-xl md:text-2xl text-white/90 font-light tracking-wide">
              {subtitle}
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
};
