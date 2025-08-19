
import React from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/LanguageContext';
import { Droplet } from 'lucide-react';

const CallToActionSection = () => {
  const { t } = useLanguage();
  
  return (
    <section className="py-16 bg-gradient-to-r from-aqua-500 to-aqua-700 text-white relative overflow-hidden">
      {/* Background water droplet decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <Droplet className="absolute top-10 left-1/4 h-20 w-20 text-white opacity-10" fill="currentColor" />
        <Droplet className="absolute bottom-10 right-1/4 h-32 w-32 text-white opacity-5" fill="currentColor" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 rounded-full bg-aqua-400 mix-blend-overlay animate-water-ripple opacity-20"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{t('home.cta.title')}</h2>
          <p className="text-xl opacity-90 mb-8">
            {t('home.cta.description')}
          </p>
          <Button size="lg" className="bg-white text-aqua-700 hover:bg-gray-100">
            {t('home.cta.button')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;
