'use client';

import { useState } from 'react';
import { useAuth } from '@/firebase';
import { GoogleAuthProvider, signInWithRedirect } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function Login() {
  const auth = useAuth();
  const { toast } = useToast();
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleLogin = async () => {
    setIsSigningIn(true);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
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
    <div className="flex min-h-[calc(100vh-240px)] flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center p-4">
        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Institutional Email</Label>
            <Input id="email" type="email" placeholder="Enter email..." disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="Enter password..." disabled />
          </div>

          <Button onClick={handleLogin} disabled={isSigningIn} className="w-full text-lg" size="lg">
            {isSigningIn ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </Button>

          <div className="relative text-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Don't have an account yet?
              </span>
            </div>
          </div>

          <Button onClick={handleLogin} disabled={isSigningIn} variant="outline" className="w-full text-lg" size="lg">
            Register Here
          </Button>
        </div>
      </div>
      <footer className="mt-auto border-t bg-gray-50 py-4">
          <div className="container mx-auto flex flex-col items-center justify-center space-y-2 text-center text-sm text-muted-foreground">
             <Link href="/admin" className="flex items-center gap-2 hover:text-primary">
                <ShieldCheck className="h-4 w-4" />
                Admin Access
            </Link>
            <p>© {new Date().getFullYear()} New Era University Library</p>
          </div>
      </footer>
    </div>
  );
}
