'use client';

import { useEffect, useState } from 'react';
import {
  ShoppingBag,
  MapPin,
  Gamepad2,
  ArrowUpRight,
  QrCode,
  Star,
  MessageSquare,
  Package,
} from 'lucide-react';
import Link from 'next/link';
import { isSupabaseConfigured } from '@/lib/supabase-client';
import {
  getLocalCodes,
  getLocalGameSessions,
  getLocalLocations,
  getLocalMessages,
  getLocalOrders,
  getLocalProducts,
  getLocalReviews,
} from '@/lib/local-store';
import { formatPrice } from '@/lib/utils';

const quickLinks = [
  { label: 'Quản lý đơn hàng', href: '/admin/orders', desc: 'Xem và cập nhật trạng thái giao hàng' },
  { label: 'Thêm địa danh mới', href: '/admin/locations', desc: 'Cập nhật thư viện di tích Hà Nội' },
  { label: 'Tạo mã kích hoạt', href: '/admin/codes', desc: 'Sinh mã cho hộp Mystery Box mới' },
  { label: 'Duyệt đánh giá', href: '/admin/reviews', desc: 'Kiểm duyệt cảm nhận khách hàng' },
];

export default function AdminDashboard() {
  const [counts, setCounts] = useState({
    orders: 0,
    revenue: 0,
    locations: 6,
    products: 3,
    codes: 4,
    sessions: 0,
    reviews: 6,
    unreadMessages: 0,
  });

  const supabaseReady = isSupabaseConfigured();

  useEffect(() => {
    const orders = getLocalOrders();
    const revenue = orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((s, o) => s + o.total_amount, 0);
    setCounts({
      orders: orders.length,
      revenue,
      locations: getLocalLocations().length,
      products: getLocalProducts().length,
      codes: getLocalCodes().length,
      sessions: getLocalGameSessions().length,
      reviews: getLocalReviews().length,
      unreadMessages: getLocalMessages().filter((m) => m.status === 'unread').length,
    });
  }, []);

  const stats = [
    { label: 'Đơn hàng', value: String(counts.orders), icon: ShoppingBag, color: 'bg-blue-50 text-blue-600', href: '/admin/orders' },
    { label: 'Doanh thu ghi nhận', value: formatPrice(counts.revenue), icon: Package, color: 'bg-emerald-50 text-emerald-600', href: '/admin/orders' },
    { label: 'Địa danh Hà Nội', value: String(counts.locations), icon: MapPin, color: 'bg-green-50 text-green-600', href: '/admin/locations' },
    { label: 'Phiên chơi', value: String(counts.sessions), icon: Gamepad2, color: 'bg-orange-50 text-orange-600', href: '/admin/players' },
    { label: 'Sản phẩm hộp', value: String(counts.products), icon: Package, color: 'bg-amber-50 text-amber-600', href: '/admin/products' },
    { label: 'Mã kích hoạt', value: String(counts.codes), icon: QrCode, color: 'bg-purple-50 text-purple-600', href: '/admin/codes' },
    { label: 'Đánh giá', value: String(counts.reviews), icon: Star, color: 'bg-yellow-50 text-yellow-600', href: '/admin/reviews' },
    { label: 'Tin nhắn chưa đọc', value: String(counts.unreadMessages), icon: MessageSquare, color: 'bg-red-50 text-deep-red-600', href: '/admin/content' },
  ];

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-bold text-charcoal-600">Tổng quan hệ thống</h1>
        <p className="mt-1 text-charcoal-400 text-sm">Hanoi Mystery Box — Admin Dashboard</p>
        {!supabaseReady && (
          <div className="mt-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
            <p className="text-amber-800 text-xs">
              Đang hoạt động ở <strong>Chế độ Cục bộ (Local Store)</strong>. Dữ liệu thay đổi trong Admin sẽ đồng bộ ngay trên trình duyệt. Cấu hình <code className="bg-amber-100 px-1 rounded">.env.local</code> để kết nối Supabase PostgreSQL.
            </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="p-5 rounded-xl bg-white border border-gray-200 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-4 w-4 text-gray-300 group-hover:text-charcoal-400 transition-colors" />
            </div>
            <p className="font-heading text-xl font-bold text-charcoal-600 truncate">{s.value}</p>
            <p className="text-gray-400 text-xs mt-1">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-white border border-gray-200">
          <h2 className="font-heading text-lg font-bold text-charcoal-600 mb-4">Thao tác nhanh</h2>
          <div className="space-y-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <div>
                  <p className="text-sm font-medium text-charcoal-600 group-hover:text-deep-red-500 transition-colors">
                    {link.label}
                  </p>
                  <p className="text-xs text-gray-400">{link.desc}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-gray-300" />
              </Link>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-xl bg-white border border-gray-200">
          <h2 className="font-heading text-lg font-bold text-charcoal-600 mb-4">Trạng thái hệ thống</h2>
          <div className="space-y-3">
            {[
              {
                label: 'Supabase Database',
                active: supabaseReady,
                note: supabaseReady ? 'Đã kết nối' : 'Chế độ cục bộ',
              },
              {
                label: 'Authentication',
                active: true,
                note: supabaseReady ? 'Supabase Auth' : 'Demo Auth sẵn sàng',
              },
              {
                label: 'Game Verification API',
                active: true,
                note: 'Hoạt động',
              },
              {
                label: 'Next.js App',
                active: true,
                note: 'Đang chạy',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
              >
                <span className="text-sm text-charcoal-500">{item.label}</span>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                    item.active
                      ? 'bg-green-100 text-green-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
