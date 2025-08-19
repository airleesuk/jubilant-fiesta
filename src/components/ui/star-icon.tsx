
import React from 'react';
import { Star } from 'lucide-react';

interface StarIconProps {
  filled?: boolean;
  className?: string;
}

export const StarIcon: React.FC<StarIconProps> = ({ 
  filled = false, 
  className = '' 
}) => {
  return (
    <Star 
      className={`${className} ${
        filled ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
      }`}
    />
  );
};
