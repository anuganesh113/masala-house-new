import React from 'react';
import { motion } from 'framer-motion';

const TextSlider = () => {
  const [highlightedIndex, setHighlightedIndex] = React.useState(0);
  const items = ["DINE-IN", "SPICES", "DINING", "BOOKING"];
  
  // Duplicate for seamless loop
  const duplicatedItems = [...items, ...items, ...items, ...items];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setHighlightedIndex((prev) => (prev + 1) % items.length);
    }, 2000); // Change highlight every 2 seconds
    return () => clearInterval(interval);
  }, [items.length]);

  const SliderRow = () => (
    <div className="owl-carousel owl-theme textSlider__carousel flex overflow-hidden">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ 
          duration: 30, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="flex whitespace-nowrap items-center"
      >
        {duplicatedItems.map((item, idx) => {
          const isHighlighted = (idx % items.length) === highlightedIndex;
          return (
            <div key={idx} className="item px-8 md:px-16">
              <div className="textSlider__card">
                <h3 
                  className={`text-6xl md:text-8xl font-black tracking-tighter transition-all duration-700 select-none ${
                    isHighlighted
                      ? "text-transparent stroke-text-primary scale-110" 
                      : "text-gray-200 scale-100"
                  }`}
                  style={{
                    WebkitTextStroke: isHighlighted ? "2px #E07B39" : "none"
                  }}
                >
                  {item}
                </h3>
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );

  return (
    <div className="bg-[#FFFCF8] py-16 md:py-24 overflow-hidden border-y border-borderCustom/30 relative">
      <SliderRow />
    </div>
  );
};

export default TextSlider;
