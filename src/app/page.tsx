'use client';

import { useState, useEffect } from 'react';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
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
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  // The main container for the authenticated view
  const AuthViewContainer = ({ children }: { children: React.ReactNode }) => (
    <div className="container mx-auto p-4 sm:p-6 md:p-8">
        <div className="flex flex-col items-center justify-center">
            {children}
        </div>
    </div>
  );

  return (
    <>
      {!user ? (
        <Login />
      ) : (
        <AuthViewContainer>
          <div className="w-full max-w-md">
            {submitted ? (
              <Card className="w-full animate-fade-in text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Welcome to NEU Library!</CardTitle>
                </CardHeader>
              </Card>
            ) : (
              <CheckInForm onSuccess={() => setSubmitted(true)} />
            )}
          </div>
        </AuthViewContainer>
      )}
    </>
  );
}
