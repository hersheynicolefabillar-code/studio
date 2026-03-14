'use client';

import { useState } from 'react';
import { useAuth } from '@/firebase';
import { GoogleAuthProvider, signInWithRedirect } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const GoogleIcon = () => (
    <svg viewBox="0 0 48 48" className="h-6 w-6">
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.022,35.37,44,30.038,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
    </svg>
);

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
        <div className="w-full max-w-sm space-y-8 text-center">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold">Sign In</h1>
                <p className="text-muted-foreground">to access the NEU Library Visitor System</p>
            </div>
          <Button onClick={handleLogin} disabled={isSigningIn} className="w-full text-lg" size="lg" variant="outline">
            {isSigningIn ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Signing in...
              </>
            ) : (
                <>
                    <GoogleIcon />
                    Sign In with Google
                </>
            )}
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
