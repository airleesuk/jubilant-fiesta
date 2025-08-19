import React from 'react';
import { Truck, Package, Droplet } from 'lucide-react';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
const HeroBanner = () => {
  const {
    t
  } = useLanguage();
  return <section className="relative bg-gradient-to-r from-softBlue to-aqua-100 py-6 px-4 overflow-hidden">
      {/* Background decorations - water droplets */}
      <div className="absolute inset-0 overflow-hidden">
        <Droplet className="absolute top-5 left-1/4 h-16 w-16 text-aqua-100 opacity-20" fill="currentColor" />
        <Droplet className="absolute bottom-5 right-1/3 h-24 w-24 text-aqua-200 opacity-20" fill="currentColor" />
        <Droplet className="absolute top-1/2 right-1/4 h-12 w-12 text-aqua-300 opacity-20" fill="currentColor" />
        
        <div className="absolute -bottom-16 left-1/2 w-64 h-64 rounded-full bg-aqua-100 mix-blend-multiply animate-water-ripple opacity-30"></div>
        <div className="absolute top-10 right-10 w-48 h-48 rounded-full bg-softGreen mix-blend-multiply animate-water-ripple animation-delay-1000 opacity-20"></div>
      </div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between relative z-10">
        {/* Left side - Truck and free delivery message */}
        
        
        {/* Right side - Logo and company name */}
        <div className="md:w-1/2 flex flex-col items-center">
          <div className="relative mb-2">
            <Globe className="h-16 w-16 text-aqua-300" strokeWidth={1.5} />
            <Droplet className="h-8 w-8 absolute top-0 right-0 text-aqua-700" fill="currentColor" strokeWidth={1} />
          </div>
          
          <div className="text-center">
            <h1 className="bg-gradient-to-r from-aqua-400 to-aqua-700 bg-clip-text text-transparent drop-shadow-sm font-bold text-4xl">WAREE</h1>
            <span className="text-gray-500 text-lg -mt-1 font-medium tracking-wider">TH</span>
          </div>
        </div>
      </div>
    </section>;
};
export default HeroBanner;