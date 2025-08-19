import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const categories = [
  {
    id: 1,
    name: "Faucet Filters",
    description: "Easily attached to your faucet for instant filtered water",
    image: "/placeholder.svg",
    path: "/filter-types/faucet"
  },
  {
    id: 2,
    name: "Pitcher Filters",
    description: "Convenient countertop solution for clean drinking water",
    image: "/placeholder.svg",
    path: "/filter-types/pitcher"
  },
  {
    id: 3,
    name: "Under-Sink Filters",
    description: "Hidden filtration systems with high capacity and performance",
    image: "/placeholder.svg",
    path: "/filter-types/under-sink"
  },
  {
    id: 4,
    name: "Whole House Filters",
    description: "Complete home water filtration for all water sources",
    image: "/placeholder.svg",
    path: "/filter-types/whole-house"
  },
  {
    id: 5,
    name: "Refrigerator Filters",
    description: "Compatible replacement filters for refrigerator water systems",
    image: "/placeholder.svg",
    path: "/filter-types/refrigerator"
  },
  {
    id: 6,
    name: "Shower Filters",
    description: "Remove chlorine and impurities for healthier skin and hair",
    image: "/placeholder.svg",
    path: "/filter-types/shower"
  }
];

const FilterCategories = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">WARREE-TH.SHOP Water Filters</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            We are a leading distributor of high-quality water filters, tanks, grease traps, septic tanks, and fiberglass tanks.
            Find premium brands like WAVE, DOS, ISAFE, and ADANCED with international standards and product warranties.
          </p>
          
          <div className="bg-softBlue rounded-lg p-6 mb-12 max-w-3xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4">Why Choose WARREE-TH.SHOP?</h2>
            <ul className="text-left space-y-3 mb-6">
              <li className="flex items-start">
                <span className="bg-aqua-500 rounded-full p-1 mr-3 mt-1">
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span><strong>Factory Price:</strong> Good quality products at an affordable price</span>
              </li>
              <li className="flex items-start">
                <span className="bg-aqua-500 rounded-full p-1 mr-3 mt-1">
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span><strong>Ready-to-Ship:</strong> Fast delivery nationwide</span>
              </li>
              <li className="flex items-start">
                <span className="bg-aqua-500 rounded-full p-1 mr-3 mt-1">
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span><strong>After-Sales Service:</strong> Professional team ready to provide support</span>
              </li>
              <li className="flex items-start">
                <span className="bg-aqua-500 rounded-full p-1 mr-3 mt-1">
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span><strong>Quality Guarantee:</strong> Confidence in product quality with warranty</span>
              </li>
            </ul>
            <Button className="bg-aqua-600 hover:bg-aqua-700">
              Contact Us For Special Pricing
            </Button>
          </div>
        </div>
        
        <h2 className="text-3xl font-bold text-center mb-8">Our Water Filter Selection</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
          Find the perfect water filtration solution for every area of your home.
          We offer a wide range of high-quality water filters to meet your needs.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              to={category.path}
              className="group block overflow-hidden rounded-lg shadow-soft hover:shadow-medium transition-all duration-300"
            >
              <div className="aspect-[4/3] bg-gray-100 relative">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent flex flex-col justify-end">
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-2">{category.name}</h3>
                    <p className="text-white/90">{category.description}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-16 bg-gray-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-center mb-6">Our Additional Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Water Tanks",
                description: "Above-ground, underground, and stainless steel water tanks in various sizes"
              },
              {
                title: "Wastewater Treatment",
                description: "Various types of wastewater treatment tanks for households and factories"
              },
              {
                title: "Grease Traps",
                description: "Stainless steel grease traps, strong, durable, and long-lasting"
              },
              {
                title: "Fiberglass Tanks",
                description: "Lightweight, strong, and corrosion-resistant fiberglass tanks"
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-soft">
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            Looking for a specific water filter or tank solution? Our team is here to help you find the perfect product for your needs.
          </p>
          <Button size="lg" className="bg-aqua-600 hover:bg-aqua-700">
            Browse All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FilterCategories;
