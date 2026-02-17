'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { VendorCategory, Product } from '@/types';
import { useCart } from '@/contexts/CartContext';

// Mock products
const mockProducts: Product[] = [
  { id: '1', vendorId: '1', name: 'Wedding Catering Package', price: 15000, category: 'Catering' },
  { id: '2', vendorId: '1', name: 'Birthday Party Catering', price: 8000, category: 'Catering' },
  { id: '3', vendorId: '2', name: 'Rose Bouquet', price: 2500, category: 'Florist' },
  { id: '4', vendorId: '2', name: 'Orchid Arrangement', price: 3500, category: 'Florist' },
  { id: '5', vendorId: '3', name: 'Stage Decoration', price: 12000, category: 'Decoration' },
  { id: '6', vendorId: '3', name: 'Hall Decoration', price: 18000, category: 'Decoration' },
  { id: '7', vendorId: '4', name: 'LED Lighting Setup', price: 9000, category: 'Lighting' },
  { id: '8', vendorId: '4', name: 'Ambient Lighting', price: 6500, category: 'Lighting' },
];

export default function UserVendorsPage() {
  const router = useRouter();
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<VendorCategory>('Catering');
  const [notification, setNotification] = useState('');

  const filteredProducts = mockProducts.filter(p => p.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
    setNotification(`${product.name} added to cart!`);
    setTimeout(() => setNotification(''), 3000);
  };

  return (
    <div className="min-h-screen p-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Browse Vendors</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push('/user')}>
              Home
            </Button>
            <Button variant="outline" onClick={() => router.push('/user/cart')}>
              View Cart
            </Button>
            <Button variant="ghost" onClick={() => router.back()}>
              LogOut
            </Button>
          </div>
        </div>

        {notification && (
          <div className="mb-4 p-4 bg-green-500/20 border border-green-500 rounded-lg text-center">
            {notification}
          </div>
        )}

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Select Vendor Category</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={selectedCategory} onValueChange={(value) => setSelectedCategory(value as VendorCategory)}>
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Catering">Catering</SelectItem>
                <SelectItem value="Florist">Florist</SelectItem>
                <SelectItem value="Decoration">Decoration</SelectItem>
                <SelectItem value="Lighting">Lighting</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map(product => (
            <Card key={product.id}>
              <CardHeader>
                <CardTitle className="text-lg">{product.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                  <span className="text-4xl">📦</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">₹{product.price}</span>
                  <Button onClick={() => handleAddToCart(product)}>
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
