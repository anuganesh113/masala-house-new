import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CateringPromoSection = () => {
  return (
    <section className="bg-[#1A1A1A] py-20 overflow-hidden relative">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side - Chefs */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 relative"
          >
            {/* Orange background block */}
            <div className="absolute top-[-20px] left-[-20px] w-64 h-64 bg-primary z-0 rounded-sm"></div>
            <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl">
              <img src="/images/promo_chefs.png" alt="Our Chefs" className="w-full h-[500px] object-cover" />
            </div>
          </motion.div>

          {/* Center - Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 text-center px-4"
          >
            <h2 className="text-white text-5xl md:text-6xl font-serif italic mb-4">
              Looking for Catering?
            </h2>
            <p className="text-gray-300 text-lg md:text-xl font-medium mb-10">
              Explore our most Exquisite Indian Menu
            </p>
            <Link 
              to="/catering" 
              className="inline-block border-2 border-primary text-white px-10 py-4 text-lg font-bold hover:bg-primary transition-all rounded-sm uppercase tracking-wider"
            >
              Get A Quote Today
            </Link>
          </motion.div>

          {/* Right Side - Stacked Images */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <div className="rounded-sm overflow-hidden shadow-xl h-60">
              <img src="/images/promo_buffet.png" alt="Catering Buffet" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-sm overflow-hidden shadow-xl h-60">
              <img src="/images/promo_table.png" alt="Table Setting" className="w-full h-full object-cover" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CateringPromoSection;
