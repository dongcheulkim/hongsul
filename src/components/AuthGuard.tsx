'use client';

import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, isReady } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isReady && !user) {
      router.replace('/login');
    }
  }, [user, isReady, router]);

  if (!isReady) return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="w-6 h-6 border-2 border-point border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!user) return null;

  return <>{children}</>;
}
