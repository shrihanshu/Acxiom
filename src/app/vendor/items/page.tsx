'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function VendorItemsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen p-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Your Items</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push('/chart')}>
              Chart
            </Button>
            <Button variant="outline" onClick={() => router.push('/vendor')}>
              Home
            </Button>
            <Button variant="ghost" onClick={() => router.back()}>
              Back
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Product List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">No products added yet</p>
              <Button onClick={() => router.push('/vendor/add-item')}>
                Add New Item
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
