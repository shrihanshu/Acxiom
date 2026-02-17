'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useCart } from '@/contexts/CartContext';

export default function CartPage() {
  const router = useRouter();
  const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen p-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Shopping Cart</h1>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => router.push('/user')}>
                Home
              </Button>
              <Button variant="outline" onClick={() => router.push('/user/vendors')}>
                View Products
              </Button>
            </div>
          </div>
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-xl text-muted-foreground mb-4">Your cart is empty</p>
              <Button onClick={() => router.push('/user/vendors')}>
                Browse Products
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push('/user')}>
              Home
            </Button>
            <Button variant="outline" onClick={() => router.push('/user/vendors')}>
              View Product
            </Button>
            <Button variant="ghost" onClick={() => router.push('/user/orders')}>
              Request Item
            </Button>
            <Button variant="ghost" onClick={() => router.push('/user/orders')}>
              Product Status
            </Button>
            <Button variant="destructive" onClick={() => router.back()}>
              LogOut
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Shopping Cart</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4">Image</th>
                    <th className="text-left p-4">Name</th>
                    <th className="text-left p-4">Price</th>
                    <th className="text-left p-4">Quantity</th>
                    <th className="text-left p-4">Total Price</th>
                    <th className="text-left p-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map(item => (
                    <tr key={item.product.id} className="border-b">
                      <td className="p-4">
                        <div className="w-16 h-16 bg-muted rounded flex items-center justify-center">
                          📦
                        </div>
                      </td>
                      <td className="p-4">{item.product.name}</td>
                      <td className="p-4">₹{item.product.price}</td>
                      <td className="p-4">
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
                          className="w-20"
                        />
                      </td>
                      <td className="p-4">₹{item.product.price * item.quantity}</td>
                      <td className="p-4">
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex justify-between items-center p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-4">
                <span className="text-xl font-bold">Grand Total: ₹{total}</span>
                <Button variant="destructive" onClick={clearCart}>
                  Delete All
                </Button>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Button
                onClick={() => router.push('/user/checkout')}
                size="lg"
                className="w-full max-w-md"
              >
                Proceed to CheckOut
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
