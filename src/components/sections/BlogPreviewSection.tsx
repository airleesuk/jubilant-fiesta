
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: "The Importance of Water Filtration for Your Health",
    excerpt: "Learn how filtered water can improve your overall health and wellbeing by removing harmful contaminants.",
    image: "/placeholder.svg",
    date: "April 12, 2025",
    slug: "/blog/importance-of-water-filtration"
  },
  {
    id: 2,
    title: "How to Choose the Right Water Filter for Your Home",
    excerpt: "Find the perfect water filtration solution based on your specific needs, water quality, and budget.",
    image: "/placeholder.svg",
    date: "March 28, 2025",
    slug: "/blog/choosing-right-water-filter"
  },
  {
    id: 3,
    title: "Understanding Different Types of Water Contaminants",
    excerpt: "Discover the common pollutants found in tap water and how specific filters target different contaminants.",
    image: "/placeholder.svg",
    date: "March 15, 2025",
    slug: "/blog/water-contaminant-types"
  }
];

const BlogPreviewSection = () => {
  return (
    <section className="py-16 bg-softBlue/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Learn More About Water Quality</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our educational resources to better understand water filtration and make informed choices.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300">
              <Link to={post.slug} className="block">
                <div className="aspect-[16/9] bg-gray-100 relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="object-cover w-full h-full"
                  />
                </div>
              </Link>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{post.date}</p>
                <Link to={post.slug} className="block">
                  <h3 className="font-bold text-xl mb-3 hover:text-aqua-600 transition-colors">{post.title}</h3>
                </Link>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <Link to={post.slug} className="inline-flex items-center text-aqua-600 hover:text-aqua-700 font-medium">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="outline" className="border-aqua-600 text-aqua-600 hover:bg-aqua-50">
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogPreviewSection;
