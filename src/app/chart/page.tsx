'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ChartPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen p-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold">Application Flow Chart</h1>
          <Button onClick={() => router.back()}>Back</Button>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Event Management System - Navigation Flow</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="border-l-4 border-primary pl-4">
              <h3 className="text-xl font-semibold mb-2">Index Page</h3>
              <p className="text-muted-foreground">Role selection: Admin, Vendor, or User</p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <Card className="bg-muted">
                <CardHeader>
                  <CardTitle className="text-lg">Admin Flow</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>• Login</p>
                  <p>• Maintenance Menu</p>
                  <p className="pl-4">- Add/Update Memberships</p>
                  <p className="pl-4">- User/Vendor Management</p>
                  <p className="pl-4">- Vendor Management</p>
                  <p>• Reports</p>
                  <p>• Transactions</p>
                </CardContent>
              </Card>

              <Card className="bg-muted">
                <CardHeader>
                  <CardTitle className="text-lg">Vendor Flow</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>• Login (with category)</p>
                  <p>• Main Page</p>
                  <p className="pl-4">- Your Item</p>
                  <p className="pl-4">- Add New Item</p>
                  <p className="pl-4">- Transaction</p>
                  <p>• Product Status</p>
                  <p>• Request Item</p>
                  <p>• View Product</p>
                </CardContent>
              </Card>

              <Card className="bg-muted">
                <CardHeader>
                  <CardTitle className="text-lg">User Flow</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>• Login</p>
                  <p>• User Dashboard</p>
                  <p className="pl-4">- Vendor (Browse by category)</p>
                  <p className="pl-4">- Cart</p>
                  <p className="pl-4">- Guest List</p>
                  <p className="pl-4">- Order Status</p>
                  <p>• Payment</p>
                  <p>• Checkout</p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-secondary p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Key Features:</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Chart link available on all pages for navigation reference</li>
                <li>• Password fields are masked for security</li>
                <li>• Radio buttons: only one selection allowed</li>
                <li>• Checkboxes: checked = yes, unchecked = no</li>
                <li>• Form validations on all input forms</li>
                <li>• Session management for authenticated users</li>
                <li>• Admin has exclusive access to maintenance features</li>
                <li>• Users cannot access maintenance modules</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
