import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface TileCardProps {
  image: string;
  name: string;
  category: string;
  size: string;
}

export const TileCard = ({ image, name, category, size }: TileCardProps) => {
  return (
    <motion.div 
      className="group relative bg-white cursor-pointer overflow-hidden"
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="aspect-[3/4] overflow-hidden relative shine-effect">
        <motion.img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-display font-bold text-[#0B2C4D] mb-1">{name}</h3>
            <p className="text-sm text-gray-400 uppercase tracking-widest">{category}</p>
          </div>
          <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#0B2C4D] group-hover:bg-[#0B2C4D] group-hover:text-white transition-all duration-300">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
          <span>{size}</span>
          <span className="font-medium text-[#C5A47E] opacity-0 group-hover:opacity-100 transition-opacity duration-300">View Details</span>
        </div>
      </div>
    </motion.div>
  );
};
