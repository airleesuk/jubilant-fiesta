
import React, { useState, useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import ProductFilters from './ProductFilters';
import ProductGrid from './ProductGrid';
import ProductSorting from './ProductSorting';
import ProductPagination from './ProductPagination';
import { Button } from '@/components/ui/button';
import { Product } from '@/types/product';
import { supabase } from '@/integrations/supabase/client';

const ShopPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<Record<string, boolean>>({
    "WAVE": false,
    "DOS": false,
    "ISAFE": false,
    "ADVANCED": false
  });
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  // Fetch products from Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select('*');
        
        if (error) {
          throw error;
        }

        if (data) {
          setProducts(data as Product[]);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products based on selected criteria
  const filteredProducts = products.filter(product => {
    // Filter by search query
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Filter by brand if any brand is selected
    const anyBrandSelected = Object.values(selectedBrands).some(value => value);
    const matchesBrand = anyBrandSelected ? (product.brand && selectedBrands[product.brand]) : true;
    
    // Filter by price range
    const minPrice = priceRange.min !== '' ? parseFloat(priceRange.min) : 0;
    const maxPrice = priceRange.max !== '' ? parseFloat(priceRange.max) : Infinity;
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    
    return matchesSearch && matchesBrand && matchesPrice;
  });

  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev => ({ ...prev, [brand]: !prev[brand] }));
  };

  const handleApplyFilters = () => {
    // This would normally update URL parameters or trigger a data fetch
    console.log("Applied filters:", { selectedBrands, priceRange, searchQuery });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedBrands({
      "WAVE": false,
      "DOS": false,
      "ISAFE": false,
      "ADVANCED": false
    });
    setPriceRange({ min: '', max: '' });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Shop Water Filters</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <ProductFilters 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedBrands={selectedBrands}
            handleBrandChange={handleBrandChange}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            onApplyFilters={handleApplyFilters}
            onClearFilters={handleClearFilters}
          />
          
          {/* Product Grid */}
          <div className="lg:col-span-3">
            <ProductSorting productCount={filteredProducts.length} />
            
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
              </div>
            ) : (
              <ProductGrid 
                products={filteredProducts} 
                emptyMessage={
                  <div>
                    <p className="text-gray-600">No products match your current filters.</p>
                    <Button 
                      variant="link" 
                      className="text-aqua-600"
                      onClick={handleClearFilters}
                    >
                      Clear all filters
                    </Button>
                  </div>
                }
              />
            )}
            
            {filteredProducts.length > 0 && (
              <ProductPagination currentPage={1} totalPages={1} />
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ShopPage;
