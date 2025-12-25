
import React from 'react';
import { motion } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
  width?: "fit-content" | "100%";
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  delay = 0, 
  direction = 'up',
  className = "",
  width = "100%"
}) => {
  const getInitialPosition = () => {
    switch(direction) {
      case 'up': return { y: 30, opacity: 0 };
      case 'down': return { y: -30, opacity: 0 };
      case 'left': return { x: 30, opacity: 0 };
      case 'right': return { x: -30, opacity: 0 };
      default: return { y: 30, opacity: 0 };
    }
  };

  return (
    <div style={{ position: "relative", width, overflow: "visible" }} className={className}>
      <motion.div
        variants={{
          hidden: getInitialPosition(),
          visible: { x: 0, y: 0, opacity: 1 }
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay, ease: [0.21, 0.45, 0.32, 0.9] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default ScrollReveal;
