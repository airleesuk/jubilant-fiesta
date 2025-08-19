import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet } from 'lucide-react';
import { Globe } from 'lucide-react';
export const NavbarLogo = () => {
  return <div className="flex-shrink-0">
      <Link to="/" className="flex items-center">
        <div className="relative h-8 w-8 mr-2">
          <Globe className="h-8 w-8 text-aqua-300" strokeWidth={1.5} />
          <Droplet className="h-4 w-4 absolute top-0 right-0 text-aqua-700" fill="currentColor" strokeWidth={1} />
        </div>
        <div className="flex flex-col">
          <span className="font-bold bg-gradient-to-r from-aqua-400 to-aqua-700 bg-clip-text drop-shadow-sm text-slate-50 text-4xl text-left my-0 mx-[6px]">WAREE</span>
          <span className="text-xs -mt-1 font-medium tracking-wider text-slate-50">TH</span>
        </div>
      </Link>
    </div>;
};