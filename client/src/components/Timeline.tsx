import { motion } from 'framer-motion';
import { useRef } from 'react';

const milestones = [
  { year: "2019", title: "Inception", description: "Founded with a vision to redefine luxury surfaces." },
  { year: "2020", title: "Global Reach", description: "First manufacturing plant established." },
  { year: "2021", title: "Blue Series", description: "Launch of our signature Navy collection." },
  { year: "2022", title: "Expansion", description: "Exporting to over 20 countries worldwide." },
  { year: "2023", title: "Digital Vault", description: "Launched the first digital specification library." },
  { year: "2025", title: "The Future", description: "Pioneering sustainable 3D textured surfaces." },
];

export const Timeline = () => {
  const scrollRef = useRef(null);

  return (
    <div className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h2 className="text-4xl font-display font-bold text-[#0B2C4D] mb-4">Our Journey</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">From humble beginnings to a global standard in surface design.</p>
      </div>

      <div 
        ref={scrollRef}
        className="overflow-x-auto pb-20 px-6 no-scrollbar cursor-grab active:cursor-grabbing"
      >
        <div className="flex space-x-24 min-w-max relative pt-20">
          {/* Connecting Line */}
          <div className="absolute top-[88px] left-0 right-0 h-[2px] bg-gray-200 w-full" />
          
          {milestones.map((item, index) => (
            <motion.div 
              key={index}
              className="relative flex flex-col items-center w-64"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="absolute top-0 w-4 h-4 rounded-full bg-[#0B2C4D] border-4 border-white shadow-lg z-10" />
              
              <div className="pt-8 text-center">
                <span className="text-5xl font-display font-bold text-gray-100 absolute -top-16 left-1/2 transform -translate-x-1/2 -z-10">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold text-[#0B2C4D] mt-4 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
