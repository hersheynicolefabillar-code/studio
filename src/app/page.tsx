'use client';

import { useState } from 'react';
import { useAuth, useUser } from '@/firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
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
      // The onAuthStateChanged listener will handle the successful login and update the UI.
      await signInWithPopup(auth, provider);
    } catch (error) {
      let title = 'Authentication Failed';
      let description = 'An unknown error occurred.';
      let shouldShowToast = true;

      if (error && typeof error === 'object' && 'code' in error) {
        const firebaseError = error as { code: string; message: string };

        switch (firebaseError.code) {
          case 'auth/popup-blocked':
            title = 'Popup Blocked';
            description = 'Your browser blocked the sign-in popup. Please allow popups for this site and try again.';
            break;
          case 'auth/popup-closed-by-user':
            // Don't show an error toast if the user intentionally closes the popup.
            shouldShowToast = false;
            break;
          case 'auth/operation-not-allowed':
            title = 'Google Sign-In Not Enabled';
            description =
              "This sign-in method isn't enabled for this app. The project administrator needs to enable it in the Firebase console.";
            break;
          default:
            description = firebaseError.message;
            break;
        }
      } else if (error instanceof Error) {
        description = error.message;
      }

      if (shouldShowToast) {
        toast({
          variant: 'destructive',
          title: title,
          description: description,
        });
      }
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
