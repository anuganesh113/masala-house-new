import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ShoppingBag } from 'lucide-react';

const ExperienceSection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-white" id="about">
      {/* Background Large Text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 pointer-events-none select-none w-full text-center">
        <span className="text-[5rem] md:text-[10rem] lg:text-[12rem] font-black text-gray-100 tracking-[0.05em] leading-none uppercase opacity-70">
          PITTSBURG
        </span>
      </div>

      <div className="site-container relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Subheading with lines */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-[2px] w-12 bg-primary" />
            <span className="text-dark font-bold italic text-lg">Since 2025</span>
            <div className="h-[2px] w-12 bg-primary" />
          </motion.div>

          {/* Main Heading */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
          >
            <span className="text-primary italic">Wonderful Dining Experience</span> <br className="hidden md:block" />
            <span className="text-dark">& Indian Food</span>
          </motion.h2>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-subtext text-base md:text-lg font-medium leading-relaxed py-8 mb-4 max-w-3xl"
          >
            Masala House was founded in 2025 by Chef Raj Sharma with a simple mission: to bring the authentic flavors of India to Concord, California. Born and raised in Delhi, Chef Raj learned the art of Indian cooking from his grandmother, who taught him the importance of freshly ground spices and traditional cooking techniques.
          </motion.p>

          {/* Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <a 
              href="#reservation" 
              className="bg-primary text-white px-14 py-5 rounded-full text-base font-bold shadow-xl hover:bg-primary-dark transition-all hover:scale-105 active:scale-95"
            >
              Find A Table
            </a>
            <a 
              href="https://order.toasttab.com/online/masala-house-concord-159-concord-ave" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-dark text-white px-14 py-5 rounded-full text-base font-bold shadow-xl hover:bg-black transition-all hover:scale-105 active:scale-95"
            >
              Order Now
            </a>
          </motion.div>
        </div>
      </div>

      {/* Decorative Images - Matching Mockup Positions */}
      
      {/* Left Spices Plate */}
      <motion.div 
        initial={{ opacity: 0, x: -100, rotate: -10 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute left-[-100px] top-1/2 -translate-y-1/2 w-[300px] md:w-[450px] lg:w-[550px] pointer-events-none z-20"
      >
        <img src="/images/about_spices.png" alt="Indian Spices" className="w-full h-auto drop-shadow-2xl" />
      </motion.div>

      {/* Right Samosas Basket */}
      <motion.div 
        initial={{ opacity: 0, x: 100, rotate: 10 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        className="absolute right-0 bottom-10 w-[200px] md:w-[250px] lg:w-[350px] pointer-events-none z-20"
      >
        <img src="/images/about_samosas.png" alt="Samosas" className="w-full h-auto drop-shadow-2xl" />
      </motion.div>

      {/* Floating Chili */}
      <motion.div 
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[20%] top-[20%] w-12 md:w-16 pointer-events-none z-20 hidden md:block"
      >
        <img src="/images/about_chili.png" alt="Chili" className="w-full h-auto drop-shadow-lg" />
      </motion.div>

      {/* Small Bowl Bottom Left (Simulated if not separate) */}
      {/* Since the spices plate image is large and likely contains most elements, I'll rely on it. 
          But I can add another decorative element if needed. */}
      
    </section>
  );
};

export default ExperienceSection;
