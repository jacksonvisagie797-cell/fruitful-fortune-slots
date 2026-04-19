import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface ScatterItem {
  id: string;
  content: string;
  top: string;
  left: string;
  rotation: number;
  scale: number;
}

const ITEMS = ['🍑', '🍋', '🍊', '🍏', '🍇', '🐎', 'house'];

/**
 * ScatterDisplay Component
 * Renders a set of items at random positions within a relative container.
 * Uses absolute positioning and Framer Motion for a polished entry.
 */
export const ScatterDisplay: React.FC = () => {
  const scatteredItems = useMemo(() => {
    return ITEMS.map((item, index) => ({
      id: `${item}-${index}`,
      content: item,
      // Random position between 5% and 85% to ensure they stay mostly within bounds
      top: `${Math.floor(Math.random() * 80) + 5}%`,
      left: `${Math.floor(Math.random() * 80) + 5}%`,
      // Random rotation for variety
      rotation: Math.floor(Math.random() * 40) - 20,
      // Slight scale variation
      scale: 0.8 + Math.random() * 0.5,
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      <div className="relative w-full h-full">
        {scatteredItems.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: item.scale, rotate: item.rotation }}
            transition={{ 
              type: 'spring', 
              stiffness: 100, 
              delay: Math.random() * 0.5 
            }}
            style={{
              position: 'absolute',
              top: item.top,
              left: item.left,
              fontSize: item.content === 'house' ? '1.5rem' : '2.5rem',
              zIndex: 10,
            }}
            className="flex items-center justify-center filter drop-shadow-lg"
          >
            {item.content === 'house' ? (
              <span className="bg-amber-500 text-white px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">
                HOUSE
              </span>
            ) : (
              item.content
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ScatterDisplay;