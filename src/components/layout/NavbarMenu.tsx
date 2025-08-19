import React from 'react';
import { MegaMenu } from './MegaMenu';
import { MegaMenuItem } from './MegaMenu';
interface NavbarMenuProps {
  items: MegaMenuItem[];
  className?: string;
}
export const NavbarMenu = ({
  items,
  className
}: NavbarMenuProps) => {
  return <div className="hidden md:block flex-1 px-8 bg-slate-50 rounded-full">
      <MegaMenu items={items} className="justify-start" />
    </div>;
};