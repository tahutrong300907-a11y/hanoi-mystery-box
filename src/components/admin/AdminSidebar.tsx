'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  MapPin,
  FolderOpen,
  Puzzle,
  QrCode,
  Users,
  Star,
  FileText,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ShoppingBag,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'Tổng quan', href: '/admin', icon: LayoutDashboard },
  { label: 'Đơn hàng', href: '/admin/orders', icon: ShoppingBag },
  { label: 'Sản phẩm', href: '/admin/products', icon: Package },
  { label: 'Địa danh', href: '/admin/locations', icon: MapPin },
  { label: 'Danh mục', href: '/admin/categories', icon: FolderOpen },
  { label: 'Câu đố', href: '/admin/puzzles', icon: Puzzle },
  { label: 'Mã kích hoạt', href: '/admin/codes', icon: QrCode },
  { label: 'Người chơi', href: '/admin/players', icon: Users },
  { label: 'Đánh giá', href: '/admin/reviews', icon: Star },
  { label: 'Khách hàng', href: '/admin/customers', icon: Users },
  { label: 'Tin nhắn & ND', href: '/admin/content', icon: FileText },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-charcoal-700">
        <Link href="/admin" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-deep-red-500 flex items-center justify-center">
            <span className="font-heading text-white text-xs font-bold">HM</span>
          </div>
          <div>
            <p className="font-heading text-white text-sm font-bold">HMB Admin</p>
            <p className="text-charcoal-400 text-xs">Quản trị hệ thống</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {NAV.map(({ label, href, icon: Icon }) => {
          const active =
            href === '/admin' ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                active
                  ? 'bg-deep-red-600 text-white'
                  : 'text-charcoal-300 hover:bg-charcoal-700 hover:text-white'
              )}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-charcoal-700 space-y-2">
        <Link
          href="/"
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-cream-300 hover:bg-charcoal-700 hover:text-white text-xs transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" /> Xem trang người dùng
        </Link>
        <div className="flex items-center gap-3 pt-2 border-t border-charcoal-700">
          <div className="w-8 h-8 rounded-full bg-charcoal-600 flex items-center justify-center">
            <span className="text-white text-xs font-medium">
              {(profile?.full_name || 'A')[0]}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-medium truncate">
              {profile?.full_name || 'Admin'}
            </p>
            <p className="text-charcoal-400 text-xs">Quản trị viên</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-charcoal-300 hover:bg-charcoal-700 hover:text-white text-sm transition-colors"
        >
          <LogOut className="h-4 w-4" /> Đăng xuất
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex w-60 bg-charcoal-800 border-r border-charcoal-700 flex-col flex-shrink-0 h-screen sticky top-0">
        <SidebarContent />
      </aside>

      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Mở menu quản trị"
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-charcoal-800 rounded-lg flex items-center justify-center text-white shadow-lg"
      >
        <Menu className="h-5 w-5" />
      </button>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-60 h-full bg-charcoal-800 shadow-2xl flex flex-col">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Đóng menu"
              className="absolute top-4 right-4 text-charcoal-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
}
