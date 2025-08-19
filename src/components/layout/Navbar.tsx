import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { NavbarMenu } from './NavbarMenu';
import { NavbarLogo } from './NavbarLogo';
import { NavbarActions } from './NavbarActions';
import { MobileMenu } from './MobileMenu';
import { navbarMenuItems } from './navbarData';
const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    t
  } = useLanguage();
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  return <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-aqua-500">
        <div className="flex items-center justify-between h-16 my-[4px] py-[2px] mx-px px-px rounded-full bg-aqua-500">
          <NavbarLogo />
          <NavbarMenu items={navbarMenuItems(t)} />
          <NavbarActions />
          
          <div className="md:hidden flex items-center space-x-1">
            <NavbarActions isMobile={true} />
            <MobileMenu isOpen={mobileMenuOpen} toggleMenu={toggleMobileMenu} menuItems={navbarMenuItems(t)} />
          </div>
        </div>
      </div>
    </header>;
};
export default Navbar;