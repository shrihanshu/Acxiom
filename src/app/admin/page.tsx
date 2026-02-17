'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';

export default function AdminDashboard() {
  const router = useRouter();
  const { user, logout } = useAuth();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/login/admin');
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen p-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold">Event Management System</h1>
            <p className="text-muted-foreground">Welcome, {user.name}</p>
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
            <CardTitle className="text-2xl">Maintenance Menu (Admin Access Only)</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Button
              onClick={() => router.push('/admin/memberships')}
              variant="default"
              className="h-24 text-lg"
            >
              Add/Update Memberships
            </Button>
            <Button
              onClick={() => router.push('/admin/users')}
              variant="default"
              className="h-24 text-lg"
            >
              User Management
            </Button>
            <Button
              onClick={() => router.push('/admin/vendors')}
              variant="default"
              className="h-24 text-lg"
            >
              Vendor Management
            </Button>
            <Button
              onClick={() => router.push('/admin/reports')}
              variant="secondary"
              className="h-24 text-lg"
            >
              Reports
            </Button>
            <Button
              onClick={() => router.push('/admin/transactions')}
              variant="secondary"
              className="h-24 text-lg"
            >
              Transactions
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
