'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';

export default function UserDashboard() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { cart } = useCart();

  useEffect(() => {
    if (!user || user.role !== 'user') {
      router.push('/login/user');
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen p-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold">WELCOME USER</h1>
            <p className="text-muted-foreground">{user.name}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push('/chart')}>
              Chart
            </Button>
            <Button variant="destructive" onClick={() => {
              logout();
              router.push('/');
            }}>
              Logout
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">User Dashboard</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button
              onClick={() => router.push('/user/vendors')}
              variant="default"
              className="h-24 text-lg"
            >
              Vendor
            </Button>
            <Button
              onClick={() => router.push('/user/cart')}
              variant="default"
              className="h-24 text-lg relative"
            >
              Cart
              {cart.length > 0 && (
                <span className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs">
                  {cart.length}
                </span>
              )}
            </Button>
            <Button
              onClick={() => router.push('/user/guest-list')}
              variant="secondary"
              className="h-24 text-lg"
            >
              Guest List
            </Button>
            <Button
              onClick={() => router.push('/user/orders')}
              variant="secondary"
              className="h-24 text-lg"
            >
              Order Status
            </Button>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Button
            onClick={() => {
              logout();
              router.push('/');
            }}
            variant="outline"
            className="w-48"
          >
            LogOut
          </Button>
        </div>
      </div>
    </div>
  );
}
