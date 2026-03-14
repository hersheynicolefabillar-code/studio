'use client';

import { useState } from 'react';
import { useAuth } from '@/firebase';
import { GoogleAuthProvider, signInWithRedirect } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Library } from 'lucide-react';

export default function Login() {
  const auth = useAuth();
  const { toast } = useToast();
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleLogin = async () => {
    setIsSigningIn(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithRedirect(auth, provider);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: errorMessage,
      });
      setIsSigningIn(false);
    }
  };

  return (
    <Card className="w-full animate-fade-in">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <Library className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="text-2xl font-bold">NEU Library</CardTitle>
        <CardDescription>Visitor Management System</CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <p className="mb-6 text-muted-foreground">Please sign in with your Google Account to continue.</p>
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
  );
}
