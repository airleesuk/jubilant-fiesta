
import React from 'react';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';

interface ProductReviewsProps {
  rating?: number;
  reviewCount?: number;
}

const ProductReviews: React.FC<ProductReviewsProps> = ({
  rating = 4,
  reviewCount = 0
}) => {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
      <div className="bg-white rounded-lg border p-6">
        <div className="flex items-center mb-6">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-6 w-6 ${i < Math.floor(rating) 
                  ? "text-yellow-400 fill-yellow-400" 
                  : "text-gray-300"}`}
              />
            ))}
          </div>
          <span className="ml-3 text-gray-700 text-lg">
            Based on {reviewCount} reviews
          </span>
        </div>
        
        <div className="border-t pt-6">
          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <div className="flex items-center">
                <span className="font-bold mr-2">John D.</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < 5 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>
              </div>
              <span className="text-sm text-gray-500">2 weeks ago</span>
            </div>
            <p className="text-gray-600">
              This filter has transformed our tap water. The taste difference is remarkable, and installation was a breeze. I'm impressed with how quickly it filters too!
            </p>
          </div>
          
          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <div className="flex items-center">
                <span className="font-bold mr-2">Sarah K.</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>
              </div>
              <span className="text-sm text-gray-500">1 month ago</span>
            </div>
            <p className="text-gray-600">
              Great filter overall. Water tastes much better, and I appreciate that it's NSF certified. The only downside is that it slightly reduces water pressure.
            </p>
          </div>
          
          <Button variant="outline" className="w-full">
            Load More Reviews
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductReviews;
