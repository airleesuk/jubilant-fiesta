
import React from 'react';
import { 
  Home,
  Filter,
  Droplets,
  Tag
} from 'lucide-react';
import { MegaMenuItem } from './MegaMenu';

// Function that returns menu items with translated labels
export const navbarMenuItems = (t: (key: string) => string): MegaMenuItem[] => [
  {
    label: t('common.home'),
    href: "/",
    icon: <Home className="h-4 w-4" />
  },
  {
    label: t('common.shop'),
    href: "/shop",
    children: [
      {
        label: "All Products",
        href: "/shop"
      },
      {
        label: "Water Filters",
        href: "/filter-types",
        children: [
          {
            label: "Under Sink Filters",
            href: "/filter-types/under-sink"
          },
          {
            label: "Whole House Systems",
            href: "/filter-types/whole-house"
          },
          {
            label: "Countertop Filters",
            href: "/filter-types/countertop"
          }
        ]
      }
    ]
  },
  {
    label: t('common.filterTypes'),
    href: "/filter-types",
    icon: <Filter className="h-4 w-4" />,
    children: [
      {
        label: "Reverse Osmosis",
        href: "/filter-types/reverse-osmosis"
      },
      {
        label: "Carbon Filters",
        href: "/filter-types/carbon"
      },
      {
        label: "UV Purification",
        href: "/filter-types/uv"
      }
    ]
  },
  {
    label: "Brands",
    href: "/brands",
    icon: <Tag className="h-4 w-4" />,
    children: [
      {
        label: "WAVE",
        href: "/brands/wave"
      },
      {
        label: "DOS",
        href: "/brands/dos"
      },
      {
        label: "ISAFE",
        href: "/brands/isafe"
      },
      {
        label: "ADVANCED",
        href: "/brands/advanced"
      }
    ]
  },
  {
    label: t('common.waterTanks'),
    href: "/shop?category=tanks",
    icon: <Droplets className="h-4 w-4" />,
    children: [
      {
        label: "PE Tanks",
        href: "/shop?category=pe-tanks",
        children: [
          {
            label: "100L PE Tank",
            href: "/shop/pe-tank-100"
          },
          {
            label: "200L PE Tank",
            href: "/shop/pe-tank-200"
          }
        ]
      },
      {
        label: "Safe Tanks",
        href: "/shop?category=safe-tanks"
      },
      {
        label: "Advanced Tanks",
        href: "/shop?category=advanced-tanks"
      },
      {
        label: "Wave Tanks",
        href: "/shop?category=wave-tanks"
      }
    ]
  },
  {
    label: t('common.resources'),
    href: "/blog"
  },
  {
    label: t('common.about'),
    href: "/about"
  }
];
