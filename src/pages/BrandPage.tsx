
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import ProductCard from '@/components/product/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';

// Mock products data organized by brand
const brandProducts = {
  wave: [
    {
      id: "wave-filter-1",
      name: "WAVE Premium Faucet Filter",
      description: "Advanced filtration with 5-stage process",
      price: 89.99,
      image: "/placeholder.svg",
      category: "faucet"
    },
    {
      id: "wave-filter-2",
      name: "WAVE Under-Sink System",
      description: "Complete under-sink water purification",
      price: 179.99,
      image: "/placeholder.svg",
      category: "under-sink"
    },
    {
      id: "wave-filter-3",
      name: "WAVE Shower Filter Pro",
      description: "Chlorine-free shower water for healthier skin",
      price: 59.99,
      image: "/placeholder.svg",
      category: "shower"
    }
  ],
  dos: [
    {
      id: "dos-filter-1",
      name: "DOS Compact Countertop Filter",
      description: "Space-saving design with powerful filtration",
      price: 79.99,
      image: "/placeholder.svg",
      category: "countertop"
    },
    {
      id: "dos-filter-2",
      name: "DOS Whole House System",
      description: "Complete home water purification solution",
      price: 749.99,
      image: "/placeholder.svg",
      category: "whole-house"
    }
  ],
  isafe: [
    {
      id: "isafe-filter-1",
      name: "ISAFE UV Purification System",
      description: "UV technology eliminates 99.9% of bacteria",
      price: 129.99,
      image: "/placeholder.svg",
      category: "uv-system"
    },
    {
      id: "isafe-filter-2",
      name: "ISAFE Reverse Osmosis System",
      description: "Ultra-pure water with reverse osmosis technology",
      price: 299.99,
      image: "/placeholder.svg",
      category: "reverse-osmosis"
    },
    {
      id: "isafe-filter-3",
      name: "ISAFE Portable Water Filter",
      description: "Clean water anywhere you go",
      price: 49.99,
      image: "/placeholder.svg",
      category: "portable"
    }
  ],
  advanced: [
    {
      id: "advanced-filter-1",
      name: "ADVANCED Commercial Filtration",
      description: "High-capacity system for businesses",
      price: 899.99,
      image: "/placeholder.svg",
      category: "commercial"
    },
    {
      id: "advanced-filter-2",
      name: "ADVANCED Industrial Water System",
      description: "Industrial-grade water treatment solution",
      price: 1299.99,
      image: "/placeholder.svg",
      category: "industrial"
    }
  ]
};

const BrandPage = () => {
  const { brandName } = useParams();
  const [activeTab, setActiveTab] = useState(brandName?.toLowerCase() || 'wave');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Update active tab when URL param changes
    if (brandName) {
      const normalizedBrandName = brandName.toLowerCase();
      if (['wave', 'dos', 'isafe', 'advanced'].includes(normalizedBrandName)) {
        setActiveTab(normalizedBrandName);
      }
    }
  }, [brandName]);

  const renderBrandContent = (brand) => {
    const products = brandProducts[brand] || [];
    
    return (
      <div>
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{brand.toUpperCase()} Water Filtration</h2>
          <p className="text-gray-600">
            Discover our premium {brand.toUpperCase()} water filtration products designed for maximum efficiency and reliability.
          </p>
        </div>
        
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
            <p className="text-lg text-gray-600">No products found for this brand.</p>
          </div>
        )}
      </div>
    );
  };
  
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Our Brands</h1>
        
        {loading ? (
          <div className="space-y-8">
            <Skeleton className="h-12 w-full max-w-md" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="border rounded-lg overflow-hidden">
                  <Skeleton className="h-64 w-full" />
                  <div className="p-4 space-y-2">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-8 w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <div className="border-b">
              <TabsList className="bg-transparent -mb-px">
                <TabsTrigger 
                  value="wave"
                  className="py-2 px-4 data-[state=active]:text-aqua-600 data-[state=active]:border-b-2 data-[state=active]:border-aqua-600"
                >
                  WAVE
                </TabsTrigger>
                <TabsTrigger 
                  value="dos"
                  className="py-2 px-4 data-[state=active]:text-aqua-600 data-[state=active]:border-b-2 data-[state=active]:border-aqua-600"
                >
                  DOS
                </TabsTrigger>
                <TabsTrigger 
                  value="isafe"
                  className="py-2 px-4 data-[state=active]:text-aqua-600 data-[state=active]:border-b-2 data-[state=active]:border-aqua-600"
                >
                  ISAFE
                </TabsTrigger>
                <TabsTrigger 
                  value="advanced"
                  className="py-2 px-4 data-[state=active]:text-aqua-600 data-[state=active]:border-b-2 data-[state=active]:border-aqua-600"
                >
                  ADVANCED
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="wave" className="mt-6">
              {renderBrandContent('wave')}
            </TabsContent>
            
            <TabsContent value="dos" className="mt-6">
              {renderBrandContent('dos')}
            </TabsContent>
            
            <TabsContent value="isafe" className="mt-6">
              {renderBrandContent('isafe')}
            </TabsContent>
            
            <TabsContent value="advanced" className="mt-6">
              {renderBrandContent('advanced')}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </Layout>
  );
};

export default BrandPage;
