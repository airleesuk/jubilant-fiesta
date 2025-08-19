
import React from 'react';
import { X, Menu, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MegaMenu, MegaMenuItem } from './MegaMenu';
import { useLanguage } from '@/context/LanguageContext';

interface MobileMenuProps {
  isOpen: boolean;
  toggleMenu: () => void;
  menuItems: MegaMenuItem[];
}

export const MobileMenu = ({ isOpen, toggleMenu, menuItems }: MobileMenuProps) => {
  const { t } = useLanguage();
  
  return (
    <>
      <Button variant="ghost" size="icon" aria-label="Menu" onClick={toggleMenu}>
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>
      
      <div className={cn(
        "md:hidden bg-white",
        isOpen ? "block border-t" : "hidden"
      )}>
        <div className="p-2">
          <MegaMenu items={menuItems} />
        </div>
        <div className="border-t p-4 flex items-center justify-between">
          <Button variant="ghost" size="sm" className="flex items-center">
            <User className="h-4 w-4 mr-2" />
            {t('common.account')}
          </Button>
          <Button variant="ghost" size="sm" className="flex items-center">
            <Search className="h-4 w-4 mr-2" />
            {t('common.search')}
          </Button>
        </div>
      </div>
    </>
  );
};
