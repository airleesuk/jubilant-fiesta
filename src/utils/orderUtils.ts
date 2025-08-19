
import { Order, OrderStatus } from "@/types/order";

// Sample order data with correctly typed status values
export const initialOrders: Order[] = [
  { 
    id: "ORD-001", 
    customer: "John Doe", 
    product: "Premium Water Filter", 
    date: "2025-04-28", 
    price: 129.99,
    status: "shipped" 
  },
  { 
    id: "ORD-002", 
    customer: "Jane Smith", 
    product: "Under-sink Filter System", 
    date: "2025-04-27", 
    price: 249.99,
    status: "preparing" 
  },
  { 
    id: "ORD-003", 
    customer: "Robert Johnson", 
    product: "Filter Replacement Kit", 
    date: "2025-04-25", 
    price: 59.99,
    status: "shipped" 
  },
  { 
    id: "ORD-004", 
    customer: "Sarah Williams", 
    product: "Alkaline Water Filter", 
    date: "2025-04-22", 
    price: 179.99,
    status: "canceled" 
  },
  { 
    id: "ORD-005", 
    customer: "Michael Brown", 
    product: "Water Testing Kit", 
    date: "2025-04-20", 
    price: 34.99,
    status: "preparing" 
  }
];

// Sort utility function for orders - fixed to handle different field types correctly
export function sortOrders<T extends keyof Order>(
  orders: Order[], 
  sortField: T | null, 
  sortDirection: "asc" | "desc"
): Order[] {
  if (!sortField) return orders;
  
  return [...orders].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    // Handle numeric fields (specifically price)
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === "asc" 
        ? aValue - bValue
        : bValue - aValue;
    }
    
    // Handle string fields
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === "asc" 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    
    // Fallback for any other case
    return 0;
  });
}

// Filter orders by status
export function filterOrdersByStatus(
  orders: Order[], 
  statusFilter: OrderStatus | "all"
): Order[] {
  return orders.filter(
    order => statusFilter === "all" || order.status === statusFilter
  );
}
