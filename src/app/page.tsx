'use client';

import { useState, useEffect } from 'react';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import CheckInForm from '@/components/check-in-form';
import { useToast } from '@/hooks/use-toast';
import { Loader2, CheckCircle } from 'lucide-react';
import Login from '@/components/login';

export default function Home() {
  const { user, isUserLoading: loading } = useUser();
  const auth = useAuth();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (user && user.email && !user.email.endsWith('@neu.edu.ph')) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'Only NEU institutional emails are allowed.',
      });
      signOut(auth);
    }
  }, [user, auth, toast]);

  if (loading || (user && user.email && !user.email.endsWith('@neu.edu.ph'))) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      {!user ? (
        <Login />
      ) : submitted ? (
        <Card className="w-full animate-fade-in text-center">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold">Welcome to NEU Library!</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>Your visit has been recorded. Enjoy your stay!</CardDescription>
          </CardContent>
        </Card>
      ) : (
        <CheckInForm onSuccess={() => setSubmitted(true)} />
      )}
    </div>
  );
}
