
import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

interface ProductFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedBrands: Record<string, boolean>;
  handleBrandChange: (brand: string) => void;
  priceRange: { min: string, max: string };
  setPriceRange: React.Dispatch<React.SetStateAction<{ min: string; max: string }>>;
  onApplyFilters: () => void;
  onClearFilters: () => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({
  searchQuery,
  setSearchQuery,
  selectedBrands,
  handleBrandChange,
  priceRange,
  setPriceRange,
  onApplyFilters,
  onClearFilters
}) => {
  const navigate = useNavigate();

  const handleViewAllBrands = () => {
    navigate('/brands');
  };

  return (
    <div className="lg:col-span-1 space-y-6">
      <div className="bg-white p-6 rounded-lg border">
        <h2 className="font-bold text-lg mb-4">Search</h2>
        <div className="relative">
          <Input 
            type="text" 
            placeholder="Search products..." 
            className="pr-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg border">
        <h2 className="font-bold text-lg mb-4">Categories</h2>
        <ul className="space-y-2">
          <li>
            <a href="#" className="text-aqua-600 font-medium">All Filters</a>
          </li>
          <li>
            <a href="#" className="text-gray-600 hover:text-aqua-600">Faucet Filters</a>
          </li>
          <li>
            <a href="#" className="text-gray-600 hover:text-aqua-600">Under-Sink Filters</a>
          </li>
          <li>
            <a href="#" className="text-gray-600 hover:text-aqua-600">Shower Filters</a>
          </li>
          <li>
            <a href="#" className="text-gray-600 hover:text-aqua-600">Pitcher Filters</a>
          </li>
          <li>
            <a href="#" className="text-gray-600 hover:text-aqua-600">Whole House Systems</a>
          </li>
          <li>
            <a href="#" className="text-gray-600 hover:text-aqua-600">Replacement Filters</a>
          </li>
        </ul>
      </div>
      
      <div className="bg-white p-6 rounded-lg border">
        <h2 className="font-bold text-lg mb-4">Filter By</h2>
        
        <div className="mb-4">
          <h3 className="font-medium mb-2">Price Range</h3>
          <div className="flex space-x-2">
            <Input 
              type="number" 
              placeholder="Min" 
              value={priceRange.min}
              onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
            />
            <span className="self-center">-</span>
            <Input 
              type="number" 
              placeholder="Max" 
              value={priceRange.max}
              onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
            />
          </div>
        </div>
        
        <div>
          <h3 className="font-medium mb-2">Brand</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="brand-wave" 
                checked={selectedBrands.WAVE}
                onCheckedChange={() => handleBrandChange("WAVE")}
              />
              <Label htmlFor="brand-wave">WAVE</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="brand-dos" 
                checked={selectedBrands.DOS}
                onCheckedChange={() => handleBrandChange("DOS")}
              />
              <Label htmlFor="brand-dos">DOS</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="brand-isafe" 
                checked={selectedBrands.ISAFE}
                onCheckedChange={() => handleBrandChange("ISAFE")}
              />
              <Label htmlFor="brand-isafe">ISAFE</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="brand-advanced" 
                checked={selectedBrands.ADVANCED}
                onCheckedChange={() => handleBrandChange("ADVANCED")}
              />
              <Label htmlFor="brand-advanced">ADVANCED</Label>
            </div>
            <Button 
              variant="link" 
              className="text-aqua-600 p-0"
              onClick={handleViewAllBrands}
            >
              View all brands
            </Button>
          </div>
        </div>
        
        <Button className="w-full mt-6" onClick={onApplyFilters}>Apply Filters</Button>
        {(searchQuery !== '' || 
          Object.values(selectedBrands).some(v => v) || 
          priceRange.min !== '' || 
          priceRange.max !== '') && (
          <Button 
            variant="outline" 
            className="w-full mt-2"
            onClick={onClearFilters}
          >
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProductFilters;
