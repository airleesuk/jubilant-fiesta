
import React from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/sections/HeroSection';
import HeroBanner from '@/components/sections/HeroBanner';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import BenefitsSection from '@/components/sections/BenefitsSection';
import FilterCategories from '@/components/sections/FilterCategories';
import BlogPreviewSection from '@/components/sections/BlogPreviewSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CallToActionSection from '@/components/sections/CallToActionSection';

const Index = () => {
  return (
    <Layout>
      <HeroBanner />
      <HeroSection />
      <FeaturedProducts />
      <BenefitsSection />
      <FilterCategories />
      <BlogPreviewSection />
      <TestimonialsSection />
      <CallToActionSection />
    </Layout>
  );
};

export default Index;
