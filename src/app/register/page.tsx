import RegisterForm from '@/components/register-form';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="flex min-h-[calc(100vh-240px)] flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center p-4">
        <div className="w-full max-w-sm space-y-6 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Register</h1>
            <p className="text-muted-foreground">
              Create your account to access the NEU Library Visitor System
            </p>
          </div>
          <RegisterForm />
           <div className="mt-4 text-center text-sm">
              Already have an account?{' '}
              <Link href="/" className="underline">
                Sign In
              </Link>
            </div>
        </div>
      </div>
      <footer className="mt-auto border-t bg-gray-50 py-4">
        <div className="container mx-auto flex items-center justify-center text-center text-sm text-muted-foreground">
          <p>© 2026 New Era University Library</p>
        </div>
      </footer>
    </div>
  );
}
