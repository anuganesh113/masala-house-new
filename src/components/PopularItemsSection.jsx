import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShoppingBag, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockMenu } from '../pages/Menu';

const PopularItemsSection = () => {
  // Get 3 top items for a single row grid
  const popularItems = mockMenu.filter(item => item.chefPick).slice(0, 3);

  return (
    <section className="section-padding bg-altBg" id="popular-items">
      <div className="site-container">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block"
          >
            Quick Grab
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-dark tracking-tighter"
          >
            Choose from our <span className="text-primary italic">delicious collection</span>
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {popularItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="card !p-0 overflow-hidden group bg-white border-none shadow-md hover:shadow-xl transition-all duration-500 rounded-[2.5rem] h-full flex flex-col">
                <div className="h-72 overflow-hidden relative">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-primary text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                    POPULAR
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-center mb-4 gap-4">
                    <h3 className="text-2xl font-black text-dark group-hover:text-primary transition-colors leading-tight">{item.name}</h3>
                    <div className="text-primary font-black text-xl whitespace-nowrap">{item.price}</div>
                  </div>
                  <p className="text-subtext text-[15px] mb-8 line-clamp-2 font-medium leading-relaxed flex-grow opacity-80">
                    {item.desc}
                  </p>
                  <div className="flex gap-4">
                    <a 
                      href="https://order.toasttab.com/online/masala-house-concord-159-concord-ave" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex-[2] bg-primary text-white py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
                    >
                      <ShoppingBag size={14} strokeWidth={3} /> ORDER NOW
                    </a>
                    <Link 
                      to={`/menu/${item.id}`}
                      className="flex-1 bg-white text-primary border border-primary/30 py-4 rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm"
                    >
                      <Eye size={18} strokeWidth={2.5} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularItemsSection;
