
import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import AddToCartButton from './AddToCartButton';
import { cn } from '@/lib/utils';

interface ProductInfoProps {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  rating?: number;
  reviewCount?: number;
}

const ProductInfo: React.FC<ProductInfoProps> = ({ 
  id, 
  name, 
  price, 
  description, 
  image,
  rating = 4,
  reviewCount = 50
}) => {
  const [quantity, setQuantity] = useState(1);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const handleIncrement = () => {
    setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  };

  return (
    <div className={cn(
      "transition-all duration-500 ease-in-out",
      isVisible ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"
    )}>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{name}</h1>
      
      {/* Rating */}
      <div className="flex items-center mb-4">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i < Math.floor(rating) 
                  ? "text-yellow-400 fill-yellow-400" 
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>
        <span className="ml-2 text-gray-600">
          {rating} ({reviewCount} reviews)
        </span>
      </div>

      {/* Price */}
      <div className="text-3xl font-bold text-gray-900 mb-4">
        ${price.toFixed(2)}
      </div>

      {/* Short description */}
      <p className="text-gray-600 mb-6">
        {description}
      </p>

      {/* Quantity selector */}
      <div className="flex items-center mb-6">
        <span className="mr-4 text-gray-700">Quantity:</span>
        <div className="flex items-center border rounded-md">
          <button 
            onClick={handleDecrement}
            className="px-3 py-1 text-gray-600 hover:bg-gray-100"
          >
            -
          </button>
          <span className="px-3 py-1">{quantity}</span>
          <button 
            onClick={handleIncrement}
            className="px-3 py-1 text-gray-600 hover:bg-gray-100"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to cart button */}
      <AddToCartButton 
        product={{ id, name, price, image }}
        quantity={quantity}
      />
    </div>
  );
};

export default ProductInfo;
