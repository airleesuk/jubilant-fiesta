
import React from 'react';
import { Link } from 'react-router-dom';
import { StarIcon } from '@/components/ui/star-icon';
import AddToCartButton from './AddToCartButton';

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  description,
  price,
  image,
  rating = 0
}) => {
  return (
    <div className="border rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow duration-300">
      <Link to={`/shop/${id}`}>
        <div className="aspect-square bg-gray-100 relative overflow-hidden">
          <img 
            src={image} 
            alt={name} 
            className="object-cover w-full h-full"
          />
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/shop/${id}`}>
          <h3 className="font-medium text-gray-900 hover:text-aqua-600 transition-colors">{name}</h3>
        </Link>
        {rating > 0 && (
          <div className="flex items-center my-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon 
                key={star}
                filled={star <= Math.floor(rating)}
                className="h-3.5 w-3.5"
              />
            ))}
            <span className="ml-1 text-xs text-gray-500">{rating.toFixed(1)}</span>
          </div>
        )}
        <p className="text-sm text-gray-500 mb-2">{description}</p>
        <div className="flex justify-between items-center">
          <span className="font-bold">${price.toFixed(2)}</span>
          <AddToCartButton 
            product={{ id, name, price, image }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
