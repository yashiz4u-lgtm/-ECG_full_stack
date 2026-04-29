'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { useEffect } from 'react';
import { SignupForm } from '@/components/auth/signup-form';
import { Heart } from 'lucide-react';
import Link from 'next/link';

export default function SignupPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Heart className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-secondary/20 flex flex-col items-center justify-center p-4">
      <div className="mb-8">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <Heart className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold text-foreground">ECG-DigitizeNet</span>
        </Link>
      </div>
      
      <SignupForm />
      
      <p className="mt-6 text-sm text-muted-foreground">
        Back to{' '}
        <Link href="/" className="text-primary font-medium hover:underline">
          home
        </Link>
      </p>
    </main>
  );
}
