
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import ProductImages from '@/components/product/ProductImages';
import ProductInfo from '@/components/product/ProductInfo';
import ProductDescription from '@/components/product/ProductDescription';
import ProductSpecifications from '@/components/product/ProductSpecifications';
import ProductReviews from '@/components/product/ProductReviews';
import ProductFaqs from '@/components/product/ProductFaqs';
import RelatedProducts from '@/components/product/RelatedProducts';
import ProductBreadcrumbs from '@/components/product/ProductBreadcrumbs';
import { Product } from '@/types/product';
import { Skeleton } from '@/components/ui/skeleton';

// Mock product data (in a real app, this would come from an API)
const product = {
  id: "wf-201",
  name: "AquaPure Elite Water Filter",
  price: 79.99,
  description: "The AquaPure Elite Water Filter provides crystal clear, great-tasting water by removing 99% of contaminants including chlorine, lead, mercury, and other heavy metals. Its advanced carbon filtration technology also reduces bad taste and odor, giving you pure drinking water straight from your tap.",
  image: "/placeholder.svg",
  rating: 4.7,
  reviewCount: 124,
  specifications: [
    { name: "Filter Life", value: "6 months or 300 gallons" },
    { name: "Flow Rate", value: "0.5 gallons per minute" },
    { name: "Dimensions", value: "10\" x 4\" x 4\"" },
    { name: "Installation", value: "No tools required" },
    { name: "Certification", value: "NSF/ANSI 42 & 53" },
    { name: "Material", value: "BPA-free plastic" }
  ],
  longDescription: "The AquaPure Elite Water Filter is designed to provide the highest quality drinking water for your home. Using a multi-stage filtration process, it effectively removes chlorine, lead, pesticides, and other contaminants while preserving essential minerals that benefit your health.\n\nThis filter installs easily on your faucet without requiring any special tools, and its compact design ensures it doesn't take up much space. The filter cartridge lasts up to 6 months or 300 gallons, making it an economical choice for clean drinking water.\n\nWith its NSF/ANSI certifications, you can be confident that this filter meets the highest standards for contaminant reduction. Choose the AquaPure Elite for better-tasting, healthier water for cooking, drinking, and making beverages.",
  faqs: [
    { 
      question: "How often do I need to replace the filter?", 
      answer: "The filter should be replaced every 6 months or after filtering approximately 300 gallons of water, whichever comes first. A filter change indicator will alert you when it's time for replacement." 
    },
    { 
      question: "Is this filter compatible with all faucets?", 
      answer: "The AquaPure Elite is compatible with most standard faucets but may not fit pull-out or spray-style faucets. Please check our compatibility guide or contact customer service if you're unsure." 
    },
    { 
      question: "How do I know if the filter is working?", 
      answer: "The filter includes a performance indicator that monitors filter status. Additionally, you should notice improved taste and clarity of your water immediately after installation." 
    },
    { 
      question: "Can I use this filter with hot water?", 
      answer: "No, this filter is designed for use with cold water only. Hot water can damage the filtration media and reduce effectiveness." 
    }
  ]
};

// Related products data - Updated to show filter types
const relatedProducts = [
  {
    id: "filter-undersink",
    name: "Under Sink Filtration System",
    description: "Advanced multi-stage filtration for your kitchen",
    price: 149.99,
    image: "/placeholder.svg"
  },
  {
    id: "filter-wholehouse",
    name: "Whole House Water System",
    description: "Complete home water filtration solution",
    price: 699.99,
    image: "/placeholder.svg"
  },
  {
    id: "filter-countertop",
    name: "Countertop Water Filter",
    description: "Compact design with powerful filtration",
    price: 89.99,
    image: "/placeholder.svg"
  },
  {
    id: "filter-replacement",
    name: "Replacement Filter Cartridge",
    description: "6-month replacement for all systems",
    price: 39.99,
    image: "/placeholder.svg"
  }
];

const ProductPage = () => {
  const { productId } = useParams();
  const [loading, setLoading] = useState(true);
  const [displayProduct, setDisplayProduct] = useState<Product | null>(null);

  // Simulate data loading
  useEffect(() => {
    setLoading(true);
    
    // In a real app, you'd fetch the product data based on productId
    const timer = setTimeout(() => {
      let productToDisplay: Product = product;
      
      // Check if we should display a related product based on productId
      if (productId) {
        const foundProduct = relatedProducts.find(p => p.id === productId);
        if (foundProduct) {
          productToDisplay = {
            ...foundProduct,
            rating: 4.5,
            reviewCount: 50,
            specifications: product.specifications,
            longDescription: "This is a related product with a placeholder description.",
            faqs: product.faqs
          };
        }
      }
      
      setDisplayProduct(productToDisplay);
      setLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, [productId]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {loading ? (
          // Loading skeleton
          <>
            <Skeleton className="h-6 w-48 mb-6" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <Skeleton className="aspect-square w-full" />
              <div>
                <Skeleton className="h-10 w-3/4 mb-4" />
                <Skeleton className="h-6 w-1/4 mb-6" />
                <Skeleton className="h-8 w-1/3 mb-4" />
                <Skeleton className="h-24 w-full mb-6" />
                <Skeleton className="h-10 w-1/2 mb-6" />
                <Skeleton className="h-12 w-full" />
              </div>
            </div>
          </>
        ) : displayProduct ? (
          <>
            {/* Breadcrumbs */}
            <ProductBreadcrumbs productName={displayProduct.name} />

            {/* Product Overview Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {/* Product Image */}
              <ProductImages image={displayProduct.image} name={displayProduct.name} />

              {/* Product Details */}
              <ProductInfo 
                id={displayProduct.id}
                name={displayProduct.name}
                price={displayProduct.price}
                description={displayProduct.description}
                image={displayProduct.image}
                rating={displayProduct.rating}
                reviewCount={displayProduct.reviewCount}
              />
            </div>

            {/* Description Tab */}
            <ProductDescription longDescription={displayProduct.longDescription} />

            {/* Specifications */}
            <ProductSpecifications specifications={displayProduct.specifications} />

            {/* Customer Reviews */}
            <ProductReviews 
              rating={displayProduct.rating} 
              reviewCount={displayProduct.reviewCount}
            />

            {/* FAQs */}
            <ProductFaqs faqs={displayProduct.faqs} />

            {/* Related Products */}
            <RelatedProducts products={relatedProducts} />
          </>
        ) : (
          <div>Product not found</div>
        )}
      </div>
    </Layout>
  );
};

export default ProductPage;
