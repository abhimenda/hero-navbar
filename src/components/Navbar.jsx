import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-colors ${scrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-2xl font-bold">Leo9 Studio</a>
        <div className="hidden md:flex space-x-6">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#work" className="hover:underline">Work</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="bg-blue-600 text-white px-4 py-2 rounded">Contact</a>
        </div>
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <span className="text-2xl">&#9776;</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          className="md:hidden bg-white shadow-md"
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          transition={{ duration: 0.3 }}
        >
          <a href="#services" className="block px-6 py-3 border-b">Services</a>
          <a href="#work" className="block px-6 py-3 border-b">Work</a>
          <a href="#about" className="block px-6 py-3 border-b">About</a>
          <a href="#contact" className="block px-6 py-3">Contact</a>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;