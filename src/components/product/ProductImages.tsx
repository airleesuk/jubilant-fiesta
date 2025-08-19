
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface ProductImagesProps {
  image: string;
  name: string;
}

const ProductImages: React.FC<ProductImagesProps> = ({ image, name }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 200);
    return () => clearTimeout(timer);
  }, [image]);

  return (
    <div className={cn(
      "bg-white rounded-lg overflow-hidden border transition-all duration-500 ease-in-out",
      isLoaded ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"
    )}>
      <div className="aspect-square">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-contain p-4"
          onLoad={() => setIsLoaded(true)}
        />
      </div>
    </div>
  );
};

export default ProductImages;
