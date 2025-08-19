
import React, { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Product } from '@/types/product';
import { supabase } from '@/integrations/supabase/client';

const ProductsManagement = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    id: '',
    name: '',
    description: '',
    price: 0,
    image: '/placeholder.svg',
    category: '',
    brand: ''
  });

  // Fetch products from Supabase
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*');
      
      if (error) {
        throw error;
      }

      if (data) {
        setProducts(data as Product[]);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value
    }));
  };

  const addProduct = async () => {
    if (!newProduct.name || !newProduct.description) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    try {
      const productId = newProduct.id || `wf-${Math.floor(Math.random() * 1000)}`;
      
      const productToAdd: Product = {
        id: productId,
        name: newProduct.name,
        description: newProduct.description,
        price: newProduct.price || 0,
        image: newProduct.image || '/placeholder.svg',
        category: newProduct.category,
        brand: newProduct.brand
      };
      
      const { data, error } = await supabase
        .from('products')
        .insert([productToAdd])
        .select();
        
      if (error) throw error;
      
      if (data) {
        setProducts([...products, data[0] as Product]);
        toast.success(`Product "${productToAdd.name}" added successfully!`);
        setShowAddDialog(false);
        resetNewProduct();
      }
    } catch (error) {
      console.error('Error adding product:', error);
      toast.error('Failed to add product');
    }
  };

  const removeProduct = async (id: string) => {
    try {
      const productToRemove = products.find(p => p.id === id);
      
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      setProducts(products.filter(p => p.id !== id));
      if (productToRemove) {
        toast.success(`Product "${productToRemove.name}" removed successfully!`);
      }
    } catch (error) {
      console.error('Error removing product:', error);
      toast.error('Failed to remove product');
    }
  };

  const resetNewProduct = () => {
    setNewProduct({
      id: '',
      name: '',
      description: '',
      price: 0,
      image: '/placeholder.svg',
      category: '',
      brand: ''
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle>Product Management</CardTitle>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button size="sm" onClick={resetNewProduct}>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label htmlFor="name">Product Name</label>
                <Input
                  id="name"
                  name="name"
                  value={newProduct.name}
                  onChange={handleChange}
                  placeholder="Product Name"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="description">Description</label>
                <Textarea
                  id="description"
                  name="description"
                  value={newProduct.description}
                  onChange={handleChange}
                  placeholder="Product Description"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="price">Price ($)</label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={newProduct.price}
                  onChange={handleChange}
                  placeholder="Price"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="category">Category</label>
                  <Input
                    id="category"
                    name="category"
                    value={newProduct.category}
                    onChange={handleChange}
                    placeholder="Category"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="brand">Brand</label>
                  <Input
                    id="brand"
                    name="brand"
                    value={newProduct.brand}
                    onChange={handleChange}
                    placeholder="Brand"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                Cancel
              </Button>
              <Button onClick={addProduct}>
                Add Product
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {products.length === 0 ? (
              <p className="text-center py-6 text-gray-500">No products found. Add your first product.</p>
            ) : (
              products.map((product) => (
                <div key={product.id} className="flex items-center justify-between border-b py-2">
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 rounded overflow-hidden bg-gray-100">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-gray-500">${product.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => removeProduct(product.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductsManagement;
