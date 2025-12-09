import { motion } from 'framer-motion';
import { ShieldCheck, Leaf, Globe, Award } from 'lucide-react';

const features = [
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Global Sourcing",
    description: "We scour the globe to find unique materials from Italy, Spain, and beyond."
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Lifetime Quality",
    description: "Engineered for durability, our surfaces stand the test of time."
  },
  {
    icon: <Leaf className="w-8 h-8" />,
    title: "Eco-Conscious",
    description: "Sustainable manufacturing processes that respect our planet."
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Award Winning",
    description: "Recognized internationally for design excellence and innovation."
  }
];

export const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-[#0B2C4D] text-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-display font-bold mb-4"
          >
            Why Modenity?
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-24 bg-[#C5A47E] mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="text-center group"
            >
              <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#C5A47E] group-hover:text-[#0B2C4D] transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-white/60 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
