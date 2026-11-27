'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Package, Gamepad2, Settings, LogOut, ChevronRight, AlertCircle } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/Button';

export default function AccountPage() {
  const { user, profile, signOut, isLoading } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="pt-20 lg:pt-24 min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-deep-red-500" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="pt-20 lg:pt-24 min-h-screen bg-cream-50">
        <div className="mx-auto max-w-lg px-4 py-20 text-center">
          <AlertCircle className="h-14 w-14 text-charcoal-200 mx-auto mb-5" />
          <h1 className="font-heading text-2xl font-bold text-charcoal-600">Vui lòng đăng nhập</h1>
          <p className="mt-3 text-charcoal-400">Bạn cần đăng nhập để xem thông tin tài khoản.</p>
          <div className="mt-6 flex gap-3 justify-center">
            <Link href="/login"><Button variant="primary" size="lg">Đăng nhập</Button></Link>
            <Link href="/register"><Button variant="outline" size="lg">Đăng ký</Button></Link>
          </div>
        </div>
      </div>
    );
  }

  const menuItems = [
    { icon: Package, label: 'Lịch sử đơn hàng', desc: 'Xem các đơn hàng đã mua', href: '/account/orders' },
    { icon: Gamepad2, label: 'Lịch sử chơi', desc: 'Tiến độ và điểm số các hành trình', href: '/account/history' },
    { icon: Settings, label: 'Cài đặt tài khoản', desc: 'Chỉnh sửa thông tin cá nhân', href: '/account/settings' },
  ];

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-cream-50">
      <div className="mx-auto max-w-2xl px-4 py-10">
        {/* Profile card */}
        <div className="p-6 rounded-2xl bg-white border border-cream-200 shadow-sm mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-deep-red-100 flex items-center justify-center">
              <User className="h-8 w-8 text-deep-red-500" />
            </div>
            <div>
              <h1 className="font-heading text-xl font-bold text-charcoal-600">{profile?.full_name || 'Người dùng'}</h1>
              <p className="text-charcoal-300 text-sm">{user.email}</p>
              {profile?.role === 'admin' && (
                <span className="inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium bg-deep-red-100 text-deep-red-600">Admin</span>
              )}
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="space-y-3 mb-6">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href}
              className="flex items-center justify-between p-5 rounded-xl bg-white border border-cream-200 hover:border-deep-red-200 hover:shadow-sm transition-all group">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-cream-100 flex items-center justify-center group-hover:bg-deep-red-50 transition-colors">
                  <item.icon className="h-5 w-5 text-charcoal-400 group-hover:text-deep-red-500 transition-colors" />
                </div>
                <div>
                  <p className="font-medium text-charcoal-600 text-sm">{item.label}</p>
                  <p className="text-charcoal-300 text-xs mt-0.5">{item.desc}</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-charcoal-200 group-hover:text-charcoal-400 transition-colors" />
            </Link>
          ))}
        </div>

        {profile?.role === 'admin' && (
          <div className="mb-6">
            <Link href="/admin" className="flex items-center justify-between p-5 rounded-xl bg-deep-red-50 border border-deep-red-100 hover:border-deep-red-200 transition-all group">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-deep-red-100 flex items-center justify-center">
                  <Settings className="h-5 w-5 text-deep-red-500" />
                </div>
                <div>
                  <p className="font-medium text-deep-red-600 text-sm">Quản trị hệ thống</p>
                  <p className="text-deep-red-400 text-xs mt-0.5">Admin Dashboard</p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-deep-red-300" />
            </Link>
          </div>
        )}

        <button onClick={handleSignOut}
          className="w-full flex items-center justify-center gap-2 p-4 rounded-xl border border-cream-200 text-charcoal-400 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all text-sm font-medium">
          <LogOut className="h-4 w-4" />
          Đăng xuất
        </button>
      </div>
    </div>
  );
}
