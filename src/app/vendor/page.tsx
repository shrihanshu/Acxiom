'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';

export default function VendorDashboard() {
  const router = useRouter();
  const { user, logout } = useAuth();

  useEffect(() => {
    if (!user || user.role !== 'vendor') {
      router.push('/login/vendor');
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen p-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold">Welcome Vendor</h1>
            <p className="text-muted-foreground">{user.name} - {user.category}</p>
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
            <CardTitle className="text-2xl">Main Page</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button
              onClick={() => router.push('/vendor/items')}
              variant="default"
              className="h-24 text-lg"
            >
              Your Item
            </Button>
            <Button
              onClick={() => router.push('/vendor/add-item')}
              variant="default"
              className="h-24 text-lg"
            >
              Add New Item
            </Button>
            <Button
              onClick={() => router.push('/vendor/transactions')}
              variant="secondary"
              className="h-24 text-lg"
            >
              Transaction
            </Button>
            <Button
              onClick={() => {
                logout();
                router.push('/');
              }}
              variant="outline"
              className="h-24 text-lg"
            >
              LogOut
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
