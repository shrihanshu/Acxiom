'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-4xl font-bold">Event Management System</CardTitle>
          <CardDescription className="text-lg">
            Select your role to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <Button
            onClick={() => router.push('/login/admin')}
            className="w-full h-16 text-xl"
            variant="default"
          >
            Admin Login
          </Button>
          <Button
            onClick={() => router.push('/login/vendor')}
            className="w-full h-16 text-xl"
            variant="secondary"
          >
            Vendor Login
          </Button>
          <Button
            onClick={() => router.push('/login/user')}
            className="w-full h-16 text-xl"
            variant="outline"
          >
            User Login
          </Button>
          <div className="pt-4 text-center">
            <Button
              onClick={() => router.push('/chart')}
              variant="link"
              className="text-muted-foreground"
            >
              View System Chart
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

