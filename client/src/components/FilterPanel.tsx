import { motion, AnimatePresence } from 'framer-motion';

interface FilterPanelProps {
  isOpen: boolean;
}

export const FilterPanel = ({ isOpen }: FilterPanelProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="bg-white border-b border-gray-100 overflow-hidden"
        >
          <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-display font-bold text-[#0B2C4D] mb-4 text-sm uppercase tracking-widest">Category</h4>
              <ul className="space-y-3 text-gray-500 text-sm">
                <li className="hover:text-[#C5A47E] cursor-pointer transition-colors">Floor Tiles</li>
                <li className="hover:text-[#C5A47E] cursor-pointer transition-colors">Wall Cladding</li>
                <li className="hover:text-[#C5A47E] cursor-pointer transition-colors">Outdoor Pavers</li>
                <li className="hover:text-[#C5A47E] cursor-pointer transition-colors">3D Textured</li>
                <li className="hover:text-[#C5A47E] cursor-pointer transition-colors">Large Format</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display font-bold text-[#0B2C4D] mb-4 text-sm uppercase tracking-widest">Finish</h4>
              <ul className="space-y-3 text-gray-500 text-sm">
                <li className="hover:text-[#C5A47E] cursor-pointer transition-colors">High Gloss</li>
                <li className="hover:text-[#C5A47E] cursor-pointer transition-colors">Matt Finish</li>
                <li className="hover:text-[#C5A47E] cursor-pointer transition-colors">Satin / Lapato</li>
                <li className="hover:text-[#C5A47E] cursor-pointer transition-colors">Wood Effect</li>
                <li className="hover:text-[#C5A47E] cursor-pointer transition-colors">Rustic / Stone</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-display font-bold text-[#0B2C4D] mb-4 text-sm uppercase tracking-widest">Size</h4>
              <div className="grid grid-cols-2 gap-2">
                <button className="px-3 py-2 border border-gray-200 text-xs hover:border-[#0B2C4D] transition-colors">600x600</button>
                <button className="px-3 py-2 border border-gray-200 text-xs hover:border-[#0B2C4D] transition-colors">600x1200</button>
                <button className="px-3 py-2 border border-gray-200 text-xs hover:border-[#0B2C4D] transition-colors">800x1600</button>
                <button className="px-3 py-2 border border-gray-200 text-xs hover:border-[#0B2C4D] transition-colors">1200x2400</button>
              </div>
            </div>
            
            <div>
              <h4 className="font-display font-bold text-[#0B2C4D] mb-4 text-sm uppercase tracking-widest">Color Palette</h4>
              <div className="flex flex-wrap gap-3">
                <div className="w-8 h-8 rounded-full bg-[#F5F1EA] border border-gray-200 cursor-pointer hover:scale-110 transition-transform" title="Beige"></div>
                <div className="w-8 h-8 rounded-full bg-[#0B2C4D] border border-gray-200 cursor-pointer hover:scale-110 transition-transform" title="Navy"></div>
                <div className="w-8 h-8 rounded-full bg-[#333333] border border-gray-200 cursor-pointer hover:scale-110 transition-transform" title="Dark Grey"></div>
                <div className="w-8 h-8 rounded-full bg-white border border-gray-200 cursor-pointer hover:scale-110 transition-transform" title="White"></div>
                <div className="w-8 h-8 rounded-full bg-[#8B4513] border border-gray-200 cursor-pointer hover:scale-110 transition-transform" title="Brown"></div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
