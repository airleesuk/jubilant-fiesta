
import React, { createContext, useContext, useState, useEffect } from 'react';

// Define our supported languages
export type Language = 'en' | 'th';

// Define our translation keys structure
export interface Translations {
  common: {
    home: string;
    shop: string;
    filterTypes: string;
    waterTanks: string;
    resources: string;
    about: string;
    cart: string;
    search: string;
    account: string;
  };
  home: {
    hero: {
      title: string;
      description: string;
      shopNow: string;
      findFilter: string;
    };
    featured: {
      title: string;
      description: string;
      viewAll: string;
      addToCart: string;
    };
    benefits: {
      title: string;
      description: string;
    };
    blog: {
      title: string;
      description: string;
      readMore: string;
      viewAll: string;
    };
    testimonials: {
      title: string;
      description: string;
    };
    cta: {
      title: string;
      description: string;
      button: string;
    };
  };
}

// Translation files
const translations: Record<Language, Translations> = {
  en: {
    common: {
      home: 'Home',
      shop: 'Shop',
      filterTypes: 'Filter Types',
      waterTanks: 'Water Tanks',
      resources: 'Resources',
      about: 'About',
      cart: 'Cart',
      search: 'Search',
      account: 'Account',
    },
    home: {
      hero: {
        title: 'Pure Water, Pure Life: Discover the Best Water Filters for Your Home',
        description: 'Enjoy clean, refreshing water straight from your tap. We offer a wide range of high-quality water filters for every need and budget.',
        shopNow: 'Shop Now',
        findFilter: 'Find Your Perfect Filter',
      },
      featured: {
        title: 'Best Selling Water Filters',
        description: 'Discover our most popular water filtration solutions, trusted by thousands of customers.',
        viewAll: 'View All Products',
        addToCart: 'Add to Cart',
      },
      benefits: {
        title: 'Why Choose AquaPure for Your Water Filter Needs?',
        description: 'We\'re committed to providing you with the best water filtration solutions for your home.',
      },
      blog: {
        title: 'Learn More About Water Quality',
        description: 'Explore our educational resources to better understand water filtration and make informed choices.',
        readMore: 'Read More',
        viewAll: 'View All Articles',
      },
      testimonials: {
        title: 'What Our Customers Say',
        description: 'Don\'t just take our word for it. Here\'s what people love about our water filters.',
      },
      cta: {
        title: 'Ready for cleaner water? Browse our full collection.',
        description: 'Discover the perfect water filter for your home and enjoy pure, refreshing water every day.',
        button: 'Shop All Filters',
      },
    },
  },
  th: {
    common: {
      home: 'หน้าหลัก',
      shop: 'สินค้า',
      filterTypes: 'ประเภทเครื่องกรอง',
      waterTanks: 'แทงค์น้ำ',
      resources: 'บทความ',
      about: 'เกี่ยวกับเรา',
      cart: 'ตะกร้าสินค้า',
      search: 'ค้นหา',
      account: 'บัญชี',
    },
    home: {
      hero: {
        title: 'น้ำบริสุทธิ์ ชีวิตบริสุทธิ์: ค้นพบเครื่องกรองน้ำที่ดีที่สุดสำหรับบ้านของคุณ',
        description: 'เพลิดเพลินกับน้ำสะอาด สดชื่นได้จากก๊อกของคุณ เรามีเครื่องกรองน้ำคุณภาพสูงหลากหลายรูปแบบสำหรับทุกความต้องการและงบประมาณ',
        shopNow: 'ซื้อเลย',
        findFilter: 'ค้นหาเครื่องกรองที่เหมาะกับคุณ',
      },
      featured: {
        title: 'เครื่องกรองน้ำขายดี',
        description: 'ค้นพบโซลูชั่นการกรองน้ำที่ได้รับความนิยมสูงสุดของเรา ไว้วางใจโดยลูกค้านับพัน',
        viewAll: 'ดูสินค้าทั้งหมด',
        addToCart: 'เพิ่มลงตะกร้า',
      },
      benefits: {
        title: 'ทำไมต้องเลือก AquaPure สำหรับความต้องการเครื่องกรองน้ำของคุณ?',
        description: 'เรามุ่งมั่นที่จะมอบโซลูชั่นการกรองน้ำที่ดีที่สุดสำหรับบ้านของคุณ',
      },
      blog: {
        title: 'เรียนรู้เพิ่มเติมเกี่ยวกับคุณภาพน้ำ',
        description: 'สำรวจแหล่งข้อมูลเพื่อทำความเข้าใจเกี่ยวกับการกรองน้ำและตัดสินใจอย่างมีข้อมูล',
        readMore: 'อ่านเพิ่มเติม',
        viewAll: 'ดูบทความทั้งหมด',
      },
      testimonials: {
        title: 'ลูกค้าของเราพูดอย่างไร',
        description: 'อย่าเชื่อแค่คำพูดของเรา นี่คือสิ่งที่ผู้คนชื่นชอบเกี่ยวกับเครื่องกรองน้ำของเรา',
      },
      cta: {
        title: 'พร้อมสำหรับน้ำที่สะอาดขึ้นหรือไม่? เรียกดูคอลเล็กชันทั้งหมดของเรา',
        description: 'ค้นพบเครื่องกรองน้ำที่สมบูรณ์แบบสำหรับบ้านของคุณและเพลิดเพลินกับน้ำบริสุทธิ์ สดชื่นทุกวัน',
        button: 'ดูเครื่องกรองทั้งหมด',
      },
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Try to get language from localStorage, default to 'en'
  const [language, setLanguage] = useState<Language>(() => {
    const storedLanguage = localStorage.getItem('language');
    return (storedLanguage as Language) || 'en';
  });

  // Update localStorage when language changes
  useEffect(() => {
    localStorage.setItem('language', language);
    // Update html lang attribute
    document.documentElement.lang = language;
  }, [language]);

  // Translation function
  const t = (key: string): string => {
    const keys = key.split('.');
    let result: any = translations[language];
    
    for (const k of keys) {
      if (result && result[k] !== undefined) {
        result = result[k];
      } else {
        // Fallback to English if key doesn't exist
        let fallback = translations['en'];
        for (const fbKey of keys) {
          if (fallback && fallback[fbKey] !== undefined) {
            fallback = fallback[fbKey];
          } else {
            return key; // Return key if even English doesn't have it
          }
        }
        return typeof fallback === 'string' ? fallback : key;
      }
    }
    
    return typeof result === 'string' ? result : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use the language context
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
