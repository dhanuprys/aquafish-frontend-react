import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface AnimatedSectionProps {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
  className?: string;
  viewportOnce?: boolean;
}

export function AnimatedSection({ 
  children, 
  delay = 0, 
  direction = 'up', 
  duration = 0.6,
  className = '',
  viewportOnce = true
}: AnimatedSectionProps) {
  
  const getVariants = () => {
    const distance = 40;
    
    switch (direction) {
      case 'up': return { hidden: { opacity: 0, y: distance }, visible: { opacity: 1, y: 0 } };
      case 'down': return { hidden: { opacity: 0, y: -distance }, visible: { opacity: 1, y: 0 } };
      case 'left': return { hidden: { opacity: 0, x: distance }, visible: { opacity: 1, x: 0 } };
      case 'right': return { hidden: { opacity: 0, x: -distance }, visible: { opacity: 1, x: 0 } };
      case 'none': return { hidden: { opacity: 0 }, visible: { opacity: 1 } };
      default: return { hidden: { opacity: 0, y: distance }, visible: { opacity: 1, y: 0 } };
    }
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: viewportOnce, margin: "-100px" }}
      transition={{ 
        duration, 
        delay, 
        ease: [0.22, 1, 0.36, 1] // Custom cubic-bezier for smooth easing
      }}
      variants={getVariants()}
    >
      {children}
    </motion.div>
  );
}
