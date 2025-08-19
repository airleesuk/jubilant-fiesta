
import React from 'react';
import { Button } from "@/components/ui/button";
import { Check, Clock, XCircle } from 'lucide-react';
import { OrderStatus } from '@/types/order';

interface OrderActionsProps {
  orderId: string;
  currentStatus: OrderStatus;
  onUpdateStatus: (id: string, status: OrderStatus) => void;
}

const OrderActions = ({ 
  orderId, 
  currentStatus, 
  onUpdateStatus 
}: OrderActionsProps) => {
  return (
    <div className="flex gap-1">
      {currentStatus !== "shipped" && (
        <Button 
          size="sm" 
          variant="outline" 
          className="h-8 w-8 p-0" 
          onClick={() => onUpdateStatus(orderId, "shipped")}
          title="Mark as shipped"
        >
          <Check className="h-4 w-4 text-green-500" />
        </Button>
      )}
      {currentStatus !== "preparing" && (
        <Button 
          size="sm" 
          variant="outline" 
          className="h-8 w-8 p-0" 
          onClick={() => onUpdateStatus(orderId, "preparing")}
          title="Mark as preparing"
        >
          <Clock className="h-4 w-4 text-yellow-500" />
        </Button>
      )}
      {currentStatus !== "canceled" && (
        <Button 
          size="sm" 
          variant="outline" 
          className="h-8 w-8 p-0" 
          onClick={() => onUpdateStatus(orderId, "canceled")}
          title="Mark as canceled"
        >
          <XCircle className="h-4 w-4 text-red-500" />
        </Button>
      )}
    </div>
  );
};

export default OrderActions;
