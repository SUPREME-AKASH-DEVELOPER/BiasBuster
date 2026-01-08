
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface BiasMeterProps {
  value: number;
  size?: number;
  animated?: boolean;
}

const BiasMeter: React.FC<BiasMeterProps> = ({ 
  value = 0, 
  size = 200, 
  animated = false 
}) => {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => {
        setAnimatedValue(value);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setAnimatedValue(value);
    }
  }, [value, animated]);

  const radius = size / 2 - 10;
  const circumference = 2 * Math.PI * radius;
  const displayValue = Math.max(0, Math.min(100, animatedValue));
  const dashOffset = circumference - (displayValue / 100) * circumference;
  
  const getColor = () => {
    if (displayValue < 30) return '#22c55e'; // Green for low bias
    if (displayValue < 60) return '#f59e0b'; // Yellow for medium bias
    return '#ef4444'; // Red for high bias
  };

  const getIndicatorTransform = () => {
    const angle = (displayValue / 100) * 180;
    return `rotate(${angle}deg)`;
  };

  // Center coordinates
  const cx = size / 2;
  const cy = size / 2;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="transform -rotate-90"
      >
        {/* Background track */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-gray-200 dark:text-gray-700"
        />

        {/* Colored progress */}
        <motion.circle
          cx={cx}
          cy={cy}
          r={radius}
          stroke={getColor()}
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeDasharray={circumference}
        />
      </svg>

      {/* Needle indicator */}
      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
        <div className="relative w-full h-full">
          <motion.div
            className="absolute top-1/2 left-1/2 w-1/2 h-1 -translate-y-1/2 bg-gray-800 dark:bg-gray-200"
            style={{ 
              transformOrigin: 'left center',
              transform: `translateX(0) rotate(0deg)` 
            }}
            initial={{ rotate: 0 }}
            animate={{ rotate: (displayValue / 100) * 180 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <div className="absolute -right-1 -top-1 w-3 h-3 rounded-full bg-gray-800 dark:bg-gray-200" />
          </motion.div>
        </div>
      </div>

      {/* Center dot */}
      <div className="absolute top-1/2 left-1/2 w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-800 dark:bg-gray-200" />

      {/* Value text */}
      <div className="absolute bottom-10 left-0 right-0 text-center">
        <motion.div
          className="text-2xl font-bold text-gray-800 dark:text-gray-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {Math.round(displayValue)}
          </motion.span>
          <span className="text-lg">/100</span>
        </motion.div>
      </div>
    </div>
  );
};

export default BiasMeter;
