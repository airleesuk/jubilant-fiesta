
import React from 'react';
import ProductCard from '@/components/product/ProductCard';
import { Product } from '@/types/product';

interface ProductGridProps {
  products: Product[];
  emptyMessage?: React.ReactNode;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, emptyMessage }) => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            description={product.description}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
      
      {products.length === 0 && (
        <div className="text-center py-12">
          {emptyMessage || <p className="text-gray-600">No products match your current filters.</p>}
        </div>
      )}
    </>
  );
};

export default ProductGrid;
