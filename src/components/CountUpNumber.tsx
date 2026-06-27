import { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useTransform, useInView } from 'motion/react';

interface CountUpNumberProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  decimals?: number;
}

export function CountUpNumber({ value, suffix = '', prefix = '', duration = 2000, decimals = 0 }: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });
  const [hasAnimated, setHasAnimated] = useState(false);
  
  // Use a spring value for smooth counting
  const springValue = useSpring(0, {
    bounce: 0,
    duration: duration,
  });

  // Format the number based on decimals
  const displayValue = useTransform(springValue, (current) => {
    return current.toFixed(decimals);
  });

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      springValue.set(value);
      setHasAnimated(true);
    }
  }, [isVisible, hasAnimated, springValue, value]);

  return (
    <span ref={ref} className="inline-block min-w-[20px]">
      {prefix}<motion.span>{displayValue}</motion.span>{suffix}
    </span>
  );
}
