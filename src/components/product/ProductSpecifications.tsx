
import React from 'react';

interface Specification {
  name: string;
  value: string;
}

interface ProductSpecificationsProps {
  specifications?: Specification[];
}

const ProductSpecifications: React.FC<ProductSpecificationsProps> = ({
  specifications = []
}) => {
  if (!specifications.length) return null;
  
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold mb-6">Specifications</h2>
      <div className="bg-white rounded-lg border overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <tbody className="divide-y divide-gray-200">
            {specifications.map((spec, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{spec.name}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{spec.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductSpecifications;
