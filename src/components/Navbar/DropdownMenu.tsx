import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './DropdownMenu.css';

interface DropdownMenuProps {
  items: string[];
  isOpen: boolean;
  onMouseLeave: () => void;
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({ items, isOpen, onMouseLeave }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="dropdown-integrated-panel"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ 
            duration: 0.4, 
            ease: [0.4, 0, 0.2, 1],
            opacity: { duration: 0.2 }
          }}
          onMouseLeave={onMouseLeave}
        >
          <motion.div 
            className="dropdown-inner-content"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.3 }}
          >
            <ul className="dropdown-vertical-list">
              {items.map((item, index) => (
                <li key={index}>
                  <a href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="dropdown-vertical-link">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DropdownMenu;
