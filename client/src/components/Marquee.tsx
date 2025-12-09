import { motion } from 'framer-motion';

export const Marquee = () => {
  return (
    <div className="bg-[#F5F1EA] py-2 overflow-hidden border-b border-[#0B2C4D]/10 z-[50] relative text-xs uppercase tracking-widest text-[#0B2C4D]">
      <div className="flex w-max animate-marquee">
        <span className="mx-8">• Premium Designer Imported Surfaces & Tiles</span>
        <span className="mx-8">• Global Designs</span>
        <span className="mx-8">• 3D Textured Finishes</span>
        <span className="mx-8">• Luxury For Every Space</span>
        <span className="mx-8">• Premium Designer Imported Surfaces & Tiles</span>
        <span className="mx-8">• Global Designs</span>
        <span className="mx-8">• 3D Textured Finishes</span>
        <span className="mx-8">• Luxury For Every Space</span>
        <span className="mx-8">• Premium Designer Imported Surfaces & Tiles</span>
        <span className="mx-8">• Global Designs</span>
        <span className="mx-8">• 3D Textured Finishes</span>
        <span className="mx-8">• Luxury For Every Space</span>
      </div>
    </div>
  );
};
