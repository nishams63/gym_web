import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Flame } from 'lucide-react';

export const Navbar = ({ onOpenJoinModal }) => {
  const [activeNav, setActiveNav] = useState('Home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Coaches', href: '#coaches' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Dynamically detect active section based on scroll position
      const scrollPosition = window.scrollY + 180;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const link = navLinks[i];
        const el = document.querySelector(link.href);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveNav(link.name);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setActiveNav(link.name);
    const targetElement = document.querySelector(link.href);
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 70;
      window.scrollTo({
        top: offsetTop > 0 ? offsetTop : 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#050505]/85 backdrop-blur-md border-b border-white/10 py-4 shadow-2xl' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Left Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, { name: 'Home', href: '#home' })}
          className="flex items-center space-x-2 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-sm bg-[#E10600] flex items-center justify-center shadow-red-glow-sm group-hover:scale-105 transition-transform">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bebas text-3xl tracking-wider text-[#E10600] font-bold">
              RONIN
            </span>
            <span className="text-[10px] tracking-[0.3em] font-semibold text-[#F5F5F5] uppercase -mt-1">
              FITNESS
            </span>
          </div>
        </a>

        {/* Center Navigation (Desktop) */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = activeNav === link.name;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors cursor-pointer ${
                  isActive ? 'text-white font-semibold' : 'text-[#F5F5F5]/80 hover:text-white'
                }`}
              >
                {link.name}
                
                {/* Red Animated Underline */}
                {isActive && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#E10600] rounded-full shadow-red-glow-sm"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                
                {/* Hover preview line */}
                {!isActive && (
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#E10600]/50 transition-all duration-300 group-hover:w-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center">
          <motion.button
            whileHover={{ scale: 1.04, y: -2, boxShadow: '0 0 25px rgba(225, 6, 0, 0.55)' }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenJoinModal}
            className="bg-[#E10600] text-white px-6 py-2.5 rounded-md font-semibold text-sm tracking-wider uppercase shadow-red-glow transition-all duration-200 border border-red-500/30 cursor-pointer"
          >
            JOIN NOW
          </motion.button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2 focus:outline-none cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-7 h-7 text-[#E10600]" /> : <Menu className="w-7 h-7" />}
        </button>

      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#050505]/95 border-b border-white/10 backdrop-blur-xl px-6 py-6"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    handleNavClick(e, link);
                  }}
                  className={`text-lg font-medium tracking-wider py-1 cursor-pointer ${
                    activeNav === link.name ? 'text-[#E10600] font-bold' : 'text-white/80'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenJoinModal();
                  }}
                  className="w-full bg-[#E10600] text-white py-3 rounded-md font-bold tracking-wider uppercase shadow-red-glow"
                >
                  JOIN NOW
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
