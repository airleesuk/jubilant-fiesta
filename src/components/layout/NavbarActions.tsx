
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageSwitcher } from '@/components/ui/language-switcher';

interface NavbarActionsProps {
  isMobile?: boolean;
}

export const NavbarActions = ({ isMobile }: NavbarActionsProps) => {
  const { totalItems } = useCart();
  const { t } = useLanguage();
  
  return (
    <div className={isMobile ? "flex items-center space-x-1" : "hidden md:flex items-center space-x-4"}>
      <LanguageSwitcher size="icon" />
      
      {!isMobile && (
        <>
          <Button variant="ghost" size="icon" aria-label={t('common.search')}>
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" aria-label={t('common.account')}>
            <User className="h-5 w-5" />
          </Button>
        </>
      )}
      
      <Link to="/cart" className={isMobile ? "relative mr-2" : ""}>
        <Button variant="ghost" size="icon" aria-label={t('common.cart')}>
          <ShoppingCart className="h-5 w-5" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-aqua-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Button>
      </Link>
    </div>
  );
};
