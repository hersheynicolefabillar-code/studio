'use client';

import { useState } from 'react';
import { useAuth, useUser } from '@/firebase';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import CheckInForm from '@/components/check-in-form';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Library, CheckCircle } from 'lucide-react';

export default function Home() {
  const { user, isUserLoading: loading } = useUser();
  const auth = useAuth();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleLogin = async () => {
    setIsSigningIn(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      if (user.email && user.email.endsWith('@neu.edu.ph')) {
        // User is valid, auth state will update via listener
      } else {
        await signOut(auth);
        throw new Error('Access denied. Only @neu.edu.ph emails are allowed.');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Authentication Failed',
        description: error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsSigningIn(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      {!user ? (
        <Card className="w-full animate-fade-in">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Library className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">NEU Library</CardTitle>
            <CardDescription>Visitor Management System</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="mb-6 text-muted-foreground">Please sign in with your NEU Google Account to continue.</p>
            <Button onClick={handleLogin} disabled={isSigningIn} className="w-full">
              {isSigningIn ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In with Google'
              )}
            </Button>
          </CardContent>
        </Card>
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
