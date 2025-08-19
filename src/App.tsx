
import React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { LanguageProvider } from "./context/LanguageContext";
import Index from "./pages/Index";
import FilterTypes from "./pages/FilterTypes";
import NotFound from "./pages/NotFound";
import ShopPage from "./pages/shop/ShopPage";
import ProductPage from "./pages/ProductPage";
import Dashboard from "./pages/Dashboard";
import CartPage from "./pages/CartPage";
import BrandPage from "./pages/BrandPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/filter-types" element={<FilterTypes />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/shop/:productId" element={<ProductPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/brands" element={<BrandPage />} />
              <Route path="/brands/:brandName" element={<BrandPage />} />
              {/* These routes will be implemented later */}
              <Route path="/filter-types/:type" element={<NotFound />} />
              <Route path="/blog" element={<NotFound />} />
              <Route path="/blog/:slug" element={<NotFound />} />
              <Route path="/about" element={<NotFound />} />
              <Route path="/contact" element={<NotFound />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </CartProvider>
  </QueryClientProvider>
);

export default App;
