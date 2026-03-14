import RegisterForm from '@/components/register-form';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="bg-background py-8 md:py-12">
      <div className="container mx-auto flex flex-col items-center justify-start">
        <div className="w-full max-w-sm space-y-6 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Create an Account</h1>
          </div>
          <RegisterForm />
          <div className="mt-4 text-center text-sm">
            <Link href="/" className="underline">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
