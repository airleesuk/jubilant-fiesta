
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  variant?: 'default' | 'ghost' | 'outline';
  size?: 'default' | 'sm' | 'icon';
  className?: string;
}

export function LanguageSwitcher({ 
  variant = 'ghost', 
  size = 'default',
  className 
}: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();
  
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'th' : 'en');
  };
  
  return (
    <Button
      variant={variant}
      size={size}
      onClick={toggleLanguage}
      className={cn("font-medium", className)}
      aria-label={`Switch to ${language === 'en' ? 'Thai' : 'English'} language`}
    >
      {language === 'en' ? 'TH' : 'EN'}
    </Button>
  );
}
