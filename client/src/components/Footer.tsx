import { Link } from 'wouter';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#0B2C4D] text-white pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <h2 className="font-display font-bold text-3xl tracking-tighter">MODENITY</h2>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            Curating the world's finest surfaces. Elevating spaces with timeless textures and modern innovation.
          </p>
        </div>

        <div>
          <h3 className="font-display font-bold text-lg mb-6 text-[#C5A47E]">Explore</h3>
          <ul className="space-y-4 text-sm text-white/70">
            <li><Link href="/collection" className="hover:text-white transition-colors">Our Collection</Link></li>
            <li><Link href="/curated" className="hover:text-white transition-colors">Curated Works</Link></li>
            <li><Link href="/vault" className="hover:text-white transition-colors">The Vault</Link></li>
            <li><Link href="/story" className="hover:text-white transition-colors">Our Story</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-lg mb-6 text-[#C5A47E]">Contact</h3>
          <ul className="space-y-4 text-sm text-white/70">
            <li>123 Design District, NY 10013</li>
            <li>+1 (555) 123-4567</li>
            <li>hello@modenity.com</li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-lg mb-6 text-[#C5A47E]">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C5A47E] hover:text-[#0B2C4D] transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C5A47E] hover:text-[#0B2C4D] transition-all">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C5A47E] hover:text-[#0B2C4D] transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
        <p>© 2025 MODENITY. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
