
import React from 'react';
import { Button } from '@/components/ui/button';
import { Check, Clock, XCircle } from 'lucide-react';
import { OrderStatus } from '@/types/order';

interface OrderTableFiltersProps {
  statusFilter: OrderStatus | "all";
  onFilterChange: (status: OrderStatus | "all") => void;
}

const OrderTableFilters = ({ 
  statusFilter, 
  onFilterChange 
}: OrderTableFiltersProps) => {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-medium">Recent Orders</h3>
      <div className="flex gap-2">
        <Button 
          variant={statusFilter === "all" ? "default" : "outline"} 
          size="sm"
          onClick={() => onFilterChange("all")}
        >
          All
        </Button>
        <Button 
          variant={statusFilter === "shipped" ? "default" : "outline"} 
          size="sm"
          onClick={() => onFilterChange("shipped")}
          className="bg-green-600 text-white hover:bg-green-700"
        >
          <Check className="mr-1 h-4 w-4" /> Shipped
        </Button>
        <Button 
          variant={statusFilter === "preparing" ? "default" : "outline"} 
          size="sm"
          onClick={() => onFilterChange("preparing")}
          className="bg-yellow-500 text-white hover:bg-yellow-600"
        >
          <Clock className="mr-1 h-4 w-4" /> Preparing
        </Button>
        <Button 
          variant={statusFilter === "canceled" ? "default" : "outline"} 
          size="sm"
          onClick={() => onFilterChange("canceled")}
          className="bg-red-500 text-white hover:bg-red-600"
        >
          <XCircle className="mr-1 h-4 w-4" /> Canceled
        </Button>
      </div>
    </div>
  );
};

export default OrderTableFilters;
