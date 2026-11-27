'use client';

import { useAuth } from '@/hooks/use-auth';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin, isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.push('/login');
    if (!isLoading && user && !isAdmin) router.push('/');
  }, [isAdmin, isLoading, user, router]);

  if (isLoading) return (
    <div className="min-h-screen bg-charcoal-800 flex items-center justify-center">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-deep-red-500" />
    </div>
  );

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
