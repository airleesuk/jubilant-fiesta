
import React, { useEffect, useState } from 'react';
import { StarIcon } from '@/components/ui/star-icon';
import { supabase } from '@/integrations/supabase/client';

interface PopularProduct {
  id: string;
  name: string;
  sold?: number;
  rating?: number;
  image: string;
}

const PopularProducts = () => {
  const [popularProducts, setPopularProducts] = useState<PopularProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPopularProducts = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select('id, name, image')
          .limit(3);
        
        if (error) {
          throw error;
        }

        if (data) {
          // Since we don't have sales or rating data in our database yet,
          // we'll add mock data for demonstration purposes
          const productsWithMockData = data.map((product, index) => ({
            ...product,
            sold: 150 - (index * 25), // Mock sold data
            rating: 4.9 - (index * 0.1) // Mock rating data
          }));
          
          setPopularProducts(productsWithMockData as PopularProduct[]);
        }
      } catch (error) {
        console.error('Error fetching popular products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {popularProducts.map((product) => (
        <div key={product.id} className="flex items-center space-x-4">
          <div className="h-10 w-10 rounded-md bg-gray-100 overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name} 
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium leading-none">{product.name}</p>
            <div className="flex items-center">
              <div className="flex mr-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon 
                    key={star} 
                    filled={product.rating ? star <= Math.floor(product.rating) : false}
                    className="h-3 w-3"
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500">{product.rating?.toFixed(1)}</span>
            </div>
          </div>
          <div className="text-sm font-medium">
            {product.sold} sold
          </div>
        </div>
      ))}
    </div>
  );
};

export default PopularProducts;
