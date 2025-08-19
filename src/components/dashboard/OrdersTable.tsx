
import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Order, OrderStatus } from '@/types/order';
import { initialOrders, sortOrders, filterOrdersByStatus } from '@/utils/orderUtils';
import OrderStatusBadge from './OrderStatusBadge';
import OrderTableFilters from './OrderTableFilters';
import OrderActions from './OrderActions';

const OrdersTable = () => {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [sortField, setSortField] = useState<keyof Order | null>("date");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  // Apply filters and sorting
  const filteredOrders = filterOrdersByStatus(orders, statusFilter);
  const sortedOrders = sortOrders(filteredOrders, sortField, sortDirection);

  const handleSort = (field: keyof Order) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const renderSortIcon = (field: keyof Order) => {
    if (sortField !== field) return null;
    return sortDirection === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />;
  };

  return (
    <div className="space-y-4">
      <OrderTableFilters 
        statusFilter={statusFilter} 
        onFilterChange={setStatusFilter} 
      />
      
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px] cursor-pointer" onClick={() => handleSort("id")}>
                <div className="flex items-center">
                  Order ID {renderSortIcon("id")}
                </div>
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("customer")}>
                <div className="flex items-center">
                  Customer {renderSortIcon("customer")}
                </div>
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("product")}>
                <div className="flex items-center">
                  Product {renderSortIcon("product")}
                </div>
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("date")}>
                <div className="flex items-center">
                  Date {renderSortIcon("date")}
                </div>
              </TableHead>
              <TableHead className="cursor-pointer text-right" onClick={() => handleSort("price")}>
                <div className="flex items-center justify-end">
                  Price {renderSortIcon("price")}
                </div>
              </TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.product}</TableCell>
                <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">${order.price.toFixed(2)}</TableCell>
                <TableCell>
                  <OrderStatusBadge status={order.status} />
                </TableCell>
                <TableCell>
                  <OrderActions
                    orderId={order.id}
                    currentStatus={order.status}
                    onUpdateStatus={updateOrderStatus}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default OrdersTable;
