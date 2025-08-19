
import React from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

// Define a minimal product interface for what we actually need
interface CartProduct {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface AddToCartButtonProps {
  product: CartProduct;
  quantity?: number;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ product, quantity = 1 }) => {
  const { addItem } = useCart();
  
  const handleAddToCart = () => {
    // Add the product to cart with the specified quantity
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    
    toast.success(`${product.name} added to cart!`);
  };
  
  return (
    <Button 
      onClick={handleAddToCart}
      className="w-full mt-2"
    >
      <ShoppingCart className="mr-2 h-4 w-4" />
      Add to Cart
    </Button>
  );
};

export default AddToCartButton;
