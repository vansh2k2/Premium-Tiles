import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Marquee } from '@/components/Marquee';
import { Footer } from '@/components/Footer';
import { ParallaxSection } from '@/components/ParallaxSection';
import { FileText, Download, Eye, HelpCircle, Box } from 'lucide-react';
import marble from '@assets/generated_images/white_marble_texture.png';

export default function Vault() {
  const [activeTab, setActiveTab] = useState('All');
  
  const tabs = ['All', 'Brochures', 'Technical Specs', 'Lookbooks'];
  
  const docs = [
    { title: "2025 Collection Overview", type: "Brochures", size: "12 MB" },
    { title: "Technical Specifications - Floor Tiles", type: "Technical Specs", size: "4.5 MB" },
    { title: "Summer Lookbook 2024", type: "Lookbooks", size: "28 MB" },
    { title: "Installation Guide", type: "Technical Specs", size: "2.1 MB" },
    { title: "Blue Series Catalog", type: "Brochures", size: "8 MB" },
    { title: "Outdoor Pavers Guide", type: "Technical Specs", size: "3.5 MB" },
    { title: "Hospitality Design Edit", type: "Lookbooks", size: "15 MB" },
    { title: "Maintenance Manual", type: "Technical Specs", size: "1.2 MB" },
  ];

  const filteredDocs = activeTab === 'All' ? docs : docs.filter(d => d.type === activeTab);

  return (
    <div className="min-h-screen bg-gray-50">
      <Marquee />
      <Navbar />

      <div className="bg-[#0B2C4D] text-white pt-40 pb-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.h1 
            className="text-5xl md:text-7xl font-display font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            THE VAULT
          </motion.h1>
          <motion.p 
            className="text-xl text-white/70 max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Architecture in Motion. Browse technical catalogs, brochures, and collection PDFs.
          </motion.p>
        </div>
      </div>
      
      <ParallaxSection image={marble} height="h-[30vh]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-12 border-b border-gray-200 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm font-bold uppercase tracking-widest px-6 py-3 rounded-full transition-all ${
                activeTab === tab 
                  ? 'bg-[#0B2C4D] text-white' 
                  : 'bg-white text-gray-500 hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {filteredDocs.map((doc, idx) => (
            <motion.div
              key={idx}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group"
            >
              <div className="flex items-center justify-center h-40 bg-gray-50 rounded-lg mb-6 group-hover:bg-[#F5F1EA] transition-colors">
                <FileText className="w-12 h-12 text-gray-300 group-hover:text-[#0B2C4D] transition-colors" />
              </div>
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-[#C5A47E] uppercase tracking-widest">{doc.type}</span>
                <span className="text-xs text-gray-400">{doc.size}</span>
              </div>
              <h3 className="font-bold text-[#0B2C4D] mb-6">{doc.title}</h3>
              
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center py-2 border border-gray-200 rounded-lg text-xs font-bold uppercase hover:bg-[#0B2C4D] hover:text-white hover:border-[#0B2C4D] transition-colors">
                  <Eye className="w-4 h-4 mr-2" /> View
                </button>
                <button className="flex-1 flex items-center justify-center py-2 bg-[#0B2C4D] text-white rounded-lg text-xs font-bold uppercase hover:bg-[#1a4c7e] transition-colors">
                  <Download className="w-4 h-4 mr-2" /> Save
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Support Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <motion.div 
             className="bg-[#0B2C4D] p-10 rounded-xl text-white flex items-center gap-6"
             whileHover={{ y: -5 }}
           >
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                 <Box className="w-8 h-8 text-[#C5A47E]" />
              </div>
              <div>
                 <h3 className="text-xl font-bold font-display mb-2">Request Samples</h3>
                 <p className="text-white/60 mb-4">Order physical samples to see and feel the texture.</p>
                 <button className="text-[#C5A47E] font-bold uppercase text-xs tracking-widest">Order Now →</button>
              </div>
           </motion.div>
           
           <motion.div 
             className="bg-white p-10 rounded-xl border border-gray-200 flex items-center gap-6"
             whileHover={{ y: -5 }}
           >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                 <HelpCircle className="w-8 h-8 text-[#0B2C4D]" />
              </div>
              <div>
                 <h3 className="text-xl font-bold font-display mb-2 text-[#0B2C4D]">FAQ</h3>
                 <p className="text-gray-500 mb-4">Have questions about installation or maintenance?</p>
                 <button className="text-[#0B2C4D] font-bold uppercase text-xs tracking-widest">Read FAQ →</button>
              </div>
           </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
