
import React from 'react';

interface ProductSortingProps {
  productCount: number;
}

const ProductSorting: React.FC<ProductSortingProps> = ({ productCount }) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <p className="text-gray-600">Showing {productCount} products</p>
      <select className="border rounded-md p-2">
        <option>Sort by: Featured</option>
        <option>Price: Low to High</option>
        <option>Price: High to Low</option>
        <option>Newest First</option>
        <option>Highest Rated</option>
      </select>
    </div>
  );
};

export default ProductSorting;
