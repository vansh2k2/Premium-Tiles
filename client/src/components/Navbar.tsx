import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Menu } from 'lucide-react';
import { QueryDrawer } from './QueryDrawer';
import { Input } from '@/components/ui/input';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Collection', path: '/collection' },
    { name: 'Curated Works', path: '/curated' },
    { name: 'The Vault', path: '/vault' },
    { name: 'Our Story', path: '/story' },
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-[38px] left-0 right-0 z-[50] transition-all duration-500 ease-in-out px-6 md:px-12 flex items-center justify-between border-b ${
          scrolled
            ? 'h-16 bg-white/80 backdrop-blur-xl shadow-sm border-white/20'
            : 'h-24 bg-transparent border-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        {/* Logo */}
        <Link href="/">
          <a className="font-display font-bold text-2xl md:text-3xl tracking-tighter text-[#0B2C4D] hover:scale-105 transition-transform duration-300">
            MODENITY
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.path}>
              <a className="relative group text-sm uppercase tracking-widest font-medium text-[#0B2C4D]/80 hover:text-[#0B2C4D] transition-colors py-2">
                {link.name}
                <motion.span
                  className="absolute bottom-0 left-0 w-full h-[1px] bg-[#0B2C4D] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />
                {location === link.path && (
                   <motion.span
                     layoutId="activeNav"
                     className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A47E]"
                   />
                )}
              </a>
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-6">
          <button
            onClick={() => setSearchOpen(true)}
            className="text-[#0B2C4D] hover:scale-110 transition-transform p-2 rounded-full hover:bg-black/5"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={() => setDrawerOpen(true)}
            className="hidden md:flex items-center justify-center px-6 py-2 rounded-full border border-[#0B2C4D] text-[#0B2C4D] text-xs font-bold uppercase tracking-widest relative overflow-hidden group transition-colors hover:text-white hover:border-[#0B2C4D]"
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">Any Query?</span>
            <div className="absolute inset-0 bg-[#0B2C4D] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out" />
          </button>
          
          <button className="md:hidden text-[#0B2C4D]">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-start justify-center pt-32"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              className="bg-white w-full max-w-2xl rounded-xl p-6 shadow-2xl mx-4"
              initial={{ y: -50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -50, opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-display text-[#0B2C4D]">Search Collection</h3>
                <button onClick={() => setSearchOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                </button>
              </div>
              <Input
                placeholder="Search tiles, finishes, colors..."
                className="w-full text-lg p-6 bg-gray-50 border-gray-200 focus-visible:ring-[#0B2C4D] transition-shadow duration-300"
                autoFocus
              />
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-400 uppercase tracking-widest">
                <span>Popular:</span>
                {['Marble', 'Wood Effect', '3D Wall', 'Outdoor'].map(tag => (
                   <span key={tag} className="cursor-pointer hover:text-[#0B2C4D] transition-colors">{tag},</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <QueryDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
};
