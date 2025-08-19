
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface ProductBreadcrumbsProps {
  productName: string;
  category?: string;
}

const ProductBreadcrumbs: React.FC<ProductBreadcrumbsProps> = ({ 
  productName,
  category = "Water Filters"
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={cn(
      "text-sm text-gray-500 mb-6 transition-all duration-500 ease-in-out",
      isVisible ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-2"
    )}>
      <Link to="/" className="hover:text-aqua-600">Home</Link>
      {' / '}
      <Link to="/shop" className="hover:text-aqua-600">{category}</Link>
      {' / '}
      <span>{productName}</span>
    </div>
  );
};

export default ProductBreadcrumbs;
