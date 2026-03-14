'use client';

import { useState } from 'react';
import { useUser } from '@/firebase';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import CheckInForm from '@/components/check-in-form';
import { Loader2, CheckCircle } from 'lucide-react';
import Login from '@/components/login';

export default function Home() {
  const { user, isUserLoading: loading } = useUser();
  const [submitted, setSubmitted] = useState(false);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-muted/50">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  // The main container for the authenticated view
  const AuthViewContainer = ({ children }: { children: React.ReactNode }) => (
    <div className="min-h-[calc(100vh-4rem)] bg-muted/50 py-8">
      <div className="container mx-auto flex flex-col items-center justify-start">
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
