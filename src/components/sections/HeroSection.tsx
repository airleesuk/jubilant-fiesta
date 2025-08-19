import React from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/LanguageContext';
const HeroSection = () => {
  const {
    t
  } = useLanguage();
  return <section className="relative bg-gradient-to-b from-softBlue to-white overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-aqua-100 mix-blend-multiply animate-water-ripple opacity-70"></div>
        <div className="absolute bottom-10 right-40 w-80 h-80 rounded-full bg-softGreen mix-blend-multiply animate-water-ripple animation-delay-1000 opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <h1 className="text-4xl lg:text-6xl text-gray-900 leading-tight mb-6 font-bold md:text-3xl">
              {t('home.hero.title')}
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-lg">
              {t('home.hero.description')}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-aqua-600 hover:bg-aqua-700">
                {t('home.hero.shopNow')}
              </Button>
              <Button size="lg" variant="outline" className="border-aqua-600 text-aqua-600 hover:bg-aqua-50">
                {t('home.hero.findFilter')}
              </Button>
            </div>
          </div>
          <div className="md:w-1/2 animate-float">
            <img alt="Crystal clear filtered water" className="rounded-lg shadow-medium" src="/lovable-uploads/76e64e6f-1fb4-47b5-b952-12460f066151.png" />
          </div>
        </div>
      </div>
    </section>;
};
export default HeroSection;