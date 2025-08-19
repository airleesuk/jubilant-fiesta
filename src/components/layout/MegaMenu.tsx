import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

export type MegaMenuItem = {
  label: string;
  href: string;
  icon?: React.ReactNode;
  children?: MegaMenuItem[];
};

interface MegaMenuProps {
  items: MegaMenuItem[];
  className?: string;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ 
  items,
  className
}) => {
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  const isMobile = useIsMobile();

  const handleToggleMenu = (label: string) => {
    if (isMobile) {
      setOpenMenus(prev => ({
        ...prev,
        [label]: !prev[label]
      }));
    }
  };

  const handleMouseEnter = (label: string) => {
    if (!isMobile) {
      setOpenMenus(prev => ({
        ...prev,
        [label]: true
      }));
    }
  };

  const handleMouseLeave = (label: string) => {
    if (!isMobile) {
      setOpenMenus(prev => ({
        ...prev,
        [label]: false
      }));
    }
  };

  const renderMenuItem = (item: MegaMenuItem, depth = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = openMenus[item.label] || false;

    return (
      <li 
        key={item.label}
        className={cn(
          "relative",
          depth > 0 ? "w-full" : ""
        )}
        onMouseEnter={() => handleMouseEnter(item.label)}
        onMouseLeave={() => handleMouseLeave(item.label)}
      >
        <div className="flex items-center">
          <Link 
            to={item.href} 
            className={cn(
              "flex items-center py-2 px-3 hover:text-aqua-600 transition-colors",
              depth > 0 ? "w-full text-sm" : "font-medium"
            )}
            onClick={hasChildren ? () => handleToggleMenu(item.label) : undefined}
          >
            {item.icon && <span className="mr-2">{item.icon}</span>}
            <span>{item.label}</span>
            {hasChildren && (
              <span className="ml-1">
                {depth > 0 ? 
                  <ChevronRight className="h-4 w-4" /> : 
                  <ChevronDown className="h-4 w-4" />
                }
              </span>
            )}
          </Link>
        </div>
        
        {hasChildren && (
          <ul 
            className={cn(
              "bg-white shadow-md rounded-md",
              depth === 0 ? "absolute left-0 min-w-[200px] z-50 animate-in fade-in-50 zoom-in-95" : 
                            "relative pl-4 border-l border-gray-100 ml-3",
              isMobile ? "static border-l-0 shadow-none" : "",
              isOpen ? "block" : "hidden"
            )}
          >
            {item.children.map(child => renderMenuItem(child, depth + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <nav className={cn("relative", className)}>
      <ul className="flex flex-col md:flex-row md:items-center md:space-x-1">
        {items.map(item => renderMenuItem(item))}
      </ul>
    </nav>
  );
};
