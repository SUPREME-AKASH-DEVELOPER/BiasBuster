
import React, { useState, useEffect, useRef } from 'react';

interface CountUpProps {
  end: number;
  start?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

const CountUp: React.FC<CountUpProps> = ({
  end,
  start = 0,
  duration = 2000,
  prefix = '',
  suffix = '',
  decimals = 0
}) => {
  const [count, setCount] = useState(start);
  const countRef = useRef(start);
  const startTimeRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const step = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }
      
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      
      const nextCount = start + progress * (end - start);
      countRef.current = nextCount;
      setCount(nextCount);
      
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      }
    };
    
    frameRef.current = requestAnimationFrame(step);
    
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [start, end, duration]);

  const formatNumber = (num: number) => {
    const fixedNum = num.toFixed(decimals);
    return fixedNum;
  };

  return <>{prefix}{formatNumber(count)}{suffix}</>;
};

export default CountUp;
