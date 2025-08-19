
import React from 'react';
import Layout from '@/components/layout/Layout';
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarHeader, 
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset
} from '@/components/ui/sidebar';
import { LayoutDashboard, Package, ShoppingCart, Users, BarChart, Settings } from 'lucide-react';
import DashboardOverview from '@/components/dashboard/DashboardOverview';
import ProductsManagement from '@/components/dashboard/ProductsManagement';

const Dashboard = () => {
  const [activePage, setActivePage] = React.useState<string>('overview');
  
  return (
    <Layout>
      <SidebarProvider defaultOpen={true}>
        <div className="min-h-screen flex w-full bg-gray-100">
          <Sidebar>
            <SidebarHeader className="flex items-center justify-center p-4">
              <h1 className="text-lg font-bold text-sidebar-foreground">WARREE-TH Admin</h1>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Dashboard</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton 
                        tooltip="Overview" 
                        isActive={activePage === 'overview'}
                        onClick={() => setActivePage('overview')}
                      >
                        <LayoutDashboard className="h-4 w-4 mr-2" />
                        <span>Overview</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton 
                        tooltip="Products" 
                        isActive={activePage === 'products'}
                        onClick={() => setActivePage('products')}
                      >
                        <Package className="h-4 w-4 mr-2" />
                        <span>Products</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton 
                        tooltip="Orders"
                        isActive={activePage === 'orders'}
                        onClick={() => setActivePage('orders')}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        <span>Orders</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton 
                        tooltip="Customers"
                        isActive={activePage === 'customers'}
                        onClick={() => setActivePage('customers')}
                      >
                        <Users className="h-4 w-4 mr-2" />
                        <span>Customers</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton 
                        tooltip="Analytics"
                        isActive={activePage === 'analytics'}
                        onClick={() => setActivePage('analytics')}
                      >
                        <BarChart className="h-4 w-4 mr-2" />
                        <span>Analytics</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton 
                        tooltip="Settings"
                        isActive={activePage === 'settings'}
                        onClick={() => setActivePage('settings')}
                      >
                        <Settings className="h-4 w-4 mr-2" />
                        <span>Settings</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="p-4 text-xs text-center text-sidebar-foreground opacity-60">
              WARREE-TH.SHOP © 2025
            </SidebarFooter>
          </Sidebar>
          
          <SidebarInset className="p-6">
            {activePage === 'overview' && <DashboardOverview />}
            {activePage === 'products' && <ProductsManagement />}
            {activePage === 'orders' && <div className="text-xl font-bold">Orders Management</div>}
            {activePage === 'customers' && <div className="text-xl font-bold">Customers Management</div>}
            {activePage === 'analytics' && <div className="text-xl font-bold">Analytics</div>}
            {activePage === 'settings' && <div className="text-xl font-bold">Settings</div>}
          </SidebarInset>
        </div>
      </SidebarProvider>
    </Layout>
  );
};

export default Dashboard;
