import { useEffect, useState, useRef } from 'react';
import { useInView } from 'motion/react';

interface TypewriterTextProps {
  text: string;
  delay?: number;
  speed?: number;
}

export function TypewriterText({ text, delay = 0, speed = 30 }: TypewriterTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });
  const [displayedText, setDisplayedText] = useState('');
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const startTimeout = setTimeout(() => {
        let currentIndex = 0;

        const typeInterval = setInterval(() => {
          if (currentIndex < text.length) {
            setDisplayedText(text.substring(0, currentIndex + 1));
            currentIndex++;
          } else {
            clearInterval(typeInterval);
            setIsDone(true);
          }
        }, speed);

        return () => clearInterval(typeInterval);
      }, delay);

      return () => clearTimeout(startTimeout);
    }
  }, [isVisible, text, delay, speed]);

  return (
    <div ref={ref} className="whitespace-pre-wrap text-slate-300 min-h-[150px]">
      {displayedText}
      {!isDone && (
        <span className={`inline-block w-2 h-5 ml-0.5 bg-slate-400 align-middle ${isVisible ? 'animate-pulse' : 'opacity-0'}`}></span>
      )}
    </div>
  );
}
