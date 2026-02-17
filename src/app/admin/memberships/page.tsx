'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { MembershipDuration } from '@/types';

export default function MembershipsPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'add' | 'update'>('add');
  const [duration, setDuration] = useState<MembershipDuration>('6months');
  const [membershipNumber, setMembershipNumber] = useState('');

  const handleAddMembership = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Membership added successfully!');
  };

  const handleUpdateMembership = (e: React.FormEvent) => {
    e.preventDefault();
    if (!membershipNumber) {
      alert('Please enter membership number');
      return;
    }
    alert('Membership updated successfully!');
  };

  return (
    <div className="min-h-screen p-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Membership Management</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push('/chart')}>
              Chart
            </Button>
            <Button variant="ghost" onClick={() => router.push('/admin')}>
              Back
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Add Membership</CardTitle>
              <p className="text-sm text-muted-foreground">
                All fields mandatory. Select duration: 6 months (default), 1 year, or 2 years.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddMembership} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="vendor-name">Vendor Name</Label>
                  <Input id="vendor-name" required className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vendor-email">Vendor Email</Label>
                  <Input id="vendor-email" type="email" required className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vendor-category">Category</Label>
                  <Input id="vendor-category" required className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label>Membership Duration</Label>
                  <RadioGroup value={duration} onValueChange={(value) => setDuration(value as MembershipDuration)}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="6months" id="6months" />
                      <Label htmlFor="6months">6 Months</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1year" id="1year" />
                      <Label htmlFor="1year">1 Year</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="2years" id="2years" />
                      <Label htmlFor="2years">2 Years</Label>
                    </div>
                  </RadioGroup>
                </div>
                <Button type="submit" className="w-full h-12">
                  Add Membership
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Update Membership</CardTitle>
              <p className="text-sm text-muted-foreground">
                Enter membership number to load details. User can extend or cancel membership.
                Default: 6 months extension.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdateMembership} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="membership-number">Membership Number</Label>
                  <Input
                    id="membership-number"
                    value={membershipNumber}
                    onChange={(e) => setMembershipNumber(e.target.value)}
                    required
                    className="h-12"
                  />
                </div>
                {membershipNumber && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="update-name">Vendor Name</Label>
                      <Input id="update-name" defaultValue="John Doe" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="update-email">Vendor Email</Label>
                      <Input id="update-email" type="email" defaultValue="john@example.com" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label>Action</Label>
                      <RadioGroup defaultValue="extend">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="extend" id="extend" />
                          <Label htmlFor="extend">Extend Membership</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="cancel" id="cancel" />
                          <Label htmlFor="cancel">Cancel Membership</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    <div className="space-y-2">
                      <Label>Extension Duration</Label>
                      <RadioGroup defaultValue="6months">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="6months" id="ext-6months" />
                          <Label htmlFor="ext-6months">6 Months</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="1year" id="ext-1year" />
                          <Label htmlFor="ext-1year">1 Year</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="2years" id="ext-2years" />
                          <Label htmlFor="ext-2years">2 Years</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </>
                )}
                <Button type="submit" className="w-full h-12">
                  Update Membership
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
