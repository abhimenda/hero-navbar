import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => (
  <section className="relative flex items-center justify-center min-h-screen text-center px-6 bg-gradient-to-b from-gray-100 to-white">
    <div className="max-w-3xl">
      <motion.h1
        className="text-5xl md:text-7xl font-extrabold mb-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Transform • Accelerate
      </motion.h1>
      <motion.p
        className="text-xl md:text-2xl mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        Redefining user experiences through Behavioural Science & AI
      </motion.p>
      <motion.a
        href="#contact"
        className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded hover:bg-blue-700"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        Design A Quote
      </motion.a>
    </div>
  </section>
);

export default Hero;