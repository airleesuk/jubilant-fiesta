
import React from 'react';
import { Check, Clock, XCircle } from 'lucide-react';
import { OrderStatus } from '@/types/order';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

const OrderStatusBadge = ({ status }: OrderStatusBadgeProps) => {
  switch (status) {
    case "shipped":
      return (
        <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
          <Check className="mr-1 h-3 w-3" /> Shipped
        </span>
      );
    case "preparing":
      return (
        <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
          <Clock className="mr-1 h-3 w-3" /> Preparing
        </span>
      );
    case "canceled":
      return (
        <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
          <XCircle className="mr-1 h-3 w-3" /> Canceled
        </span>
      );
  }
};

export default OrderStatusBadge;
