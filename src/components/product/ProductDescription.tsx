
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface ProductDescriptionProps {
  longDescription?: string;
}

const ProductDescription: React.FC<ProductDescriptionProps> = ({ 
  longDescription = '' 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={cn(
      "mb-12 transition-all duration-500 ease-in-out",
      isVisible ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"
    )}>
      <div className="border-b border-gray-200">
        <div className="flex overflow-x-auto">
          <button 
            className={cn(
              "px-6 py-3 font-medium transition-colors duration-300",
              activeTab === 'description' 
                ? "border-b-2 border-aqua-600 text-aqua-600" 
                : "text-gray-500 hover:text-gray-700"
            )}
            onClick={() => setActiveTab('description')}
          >
            Description
          </button>
          <button 
            className={cn(
              "px-6 py-3 font-medium transition-colors duration-300",
              activeTab === 'specifications' 
                ? "border-b-2 border-aqua-600 text-aqua-600" 
                : "text-gray-500 hover:text-gray-700"
            )}
            onClick={() => setActiveTab('specifications')}
          >
            Specifications
          </button>
          <button 
            className={cn(
              "px-6 py-3 font-medium transition-colors duration-300",
              activeTab === 'reviews' 
                ? "border-b-2 border-aqua-600 text-aqua-600" 
                : "text-gray-500 hover:text-gray-700"
            )}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews
          </button>
        </div>
      </div>

      <div className="py-6">
        <div className="prose max-w-none">
          <p className="whitespace-pre-line">{longDescription}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDescription;
