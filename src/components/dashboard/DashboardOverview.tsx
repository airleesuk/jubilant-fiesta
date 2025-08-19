
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, ShoppingCart, Users, ChartBarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SalesChart from './SalesChart';
import PopularProducts from './PopularProducts';
import OrdersTable from './OrdersTable';

const DashboardOverview = () => {
  const [chartType, setChartType] = useState<'area' | 'bar'>('area');
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <span className="text-sm text-gray-500">Welcome back, Admin</span>
      </div>
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Sales" 
          value="$24,780" 
          description="+12% from last month" 
          trend="up"
          icon={<ChartBarIcon className="h-4 w-4" />}
        />
        <StatCard 
          title="Products Sold" 
          value="384" 
          description="+8% from last month" 
          trend="up"
          icon={<Package className="h-4 w-4" />}
        />
        <OrderStatusCard />
        <StatCard 
          title="Customers" 
          value="1,284" 
          description="+20% from last month" 
          trend="up"
          icon={<Users className="h-4 w-4" />}
        />
      </div>
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle>Monthly Sales</CardTitle>
              <CardDescription>Sales performance over the last 6 months</CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button
                variant={chartType === 'area' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setChartType('area')}
              >
                Area
              </Button>
              <Button
                variant={chartType === 'bar' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setChartType('bar')}
              >
                Bar
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <SalesChart chartType={chartType} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Popular Products</CardTitle>
            <CardDescription>Top selling products this month</CardDescription>
          </CardHeader>
          <CardContent>
            <PopularProducts />
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Order Management</CardTitle>
          <CardDescription>Track and manage recent orders</CardDescription>
        </CardHeader>
        <CardContent>
          <OrdersTable />
        </CardContent>
      </Card>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  trend: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
}

const StatCard = ({ title, value, description, trend, icon }: StatCardProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className={`text-xs ${
          trend === 'up' ? 'text-green-500' : 
          trend === 'down' ? 'text-red-500' : 'text-gray-500'
        }`}>
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

const OrderStatusCard = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">Order Status</CardTitle>
        <ShoppingCart className="h-4 w-4" />
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="mr-2 h-2 w-2 rounded-full bg-green-500" />
            <span className="text-xs">Shipped</span>
          </div>
          <span className="text-xs font-medium">24</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="mr-2 h-2 w-2 rounded-full bg-yellow-500" />
            <span className="text-xs">In Preparation</span>
          </div>
          <span className="text-xs font-medium">12</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="mr-2 h-2 w-2 rounded-full bg-red-500" />
            <span className="text-xs">Canceled</span>
          </div>
          <span className="text-xs font-medium">2</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardOverview;
