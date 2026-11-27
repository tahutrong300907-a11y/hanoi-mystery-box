'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Package, AlertCircle, ChevronLeft, Eye } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { createClient, isSupabaseConfigured } from '@/lib/supabase-client';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { formatDateTime, formatPrice, getStatusLabel } from '@/lib/utils';
import { getLocalOrders, type StoredOrder } from '@/lib/local-store';

function getOrderBadgeVariant(status: string): 'warning' | 'info' | 'golden' | 'success' | 'danger' {
  if (status === 'delivered') return 'success';
  if (status === 'cancelled') return 'danger';
  if (status === 'confirmed') return 'info';
  if (status === 'shipping' || status === 'shipped') return 'golden';
  return 'warning';
}

export default function AccountOrdersPage() {
  const { user, isLoading } = useAuth();
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<StoredOrder | null>(null);

  useEffect(() => {
    const loadOrders = async () => {
      const localOrders = getLocalOrders();

      if (user && isSupabaseConfigured()) {
        try {
          const supabase = createClient();
          const { data } = await supabase
            .from('orders')
            .select('*, order_items(*)')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

          if (data && data.length > 0) {
            const mapped: StoredOrder[] = data.map((o: Record<string, unknown>) => ({
              id: String(o.id),
              order_code: String(o.order_code),
              user_email: (o.customer_email as string) || null,
              customer_name: String(o.customer_name || ''),
              customer_phone: String(o.customer_phone || ''),
              customer_email: String(o.customer_email || ''),
              shipping_address: String(o.shipping_address || ''),
              shipping_city: '',
              payment_method: (o.payment_method as 'cod' | 'bank_transfer') || 'cod',
              note: (o.notes as string) || undefined,
              subtotal: Number(o.subtotal || 0),
              shipping_fee: Number(o.shipping_fee || 0),
              total_amount: Number(o.total_amount || 0),
              status: (o.status as StoredOrder['status']) || 'pending',
              payment_status: (o.payment_status as StoredOrder['payment_status']) || 'pending',
              items: Array.isArray(o.order_items)
                ? (o.order_items as Record<string, unknown>[]).map((i) => ({
                    product_id: String(i.product_id || ''),
                    product_name: String(i.product_name || 'Hanoi Mystery Box'),
                    quantity: Number(i.quantity || 1),
                    unit_price: Number(i.unit_price || 0),
                    subtotal: Number(i.subtotal || 0),
                  }))
                : [],
              created_at: String(o.created_at),
            }));
            setOrders(mapped);
            setLoadingOrders(false);
            return;
          }
        } catch {
          // Fall back to local orders
        }
      }

      const filtered = user?.email
        ? localOrders.filter(
            (o) =>
              !o.user_email ||
              o.user_email.toLowerCase() === user.email?.toLowerCase() ||
              o.customer_email.toLowerCase() === user.email?.toLowerCase()
          )
        : localOrders;
      setOrders(filtered);
      setLoadingOrders(false);
    };

    if (!isLoading) {
      loadOrders();
    }
  }, [user, isLoading]);

  if (isLoading || loadingOrders) {
    return (
      <div className="pt-24 min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-deep-red-500" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="pt-24 min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-14 w-14 text-charcoal-200 mx-auto mb-4" />
          <p className="text-charcoal-400">
            Vui lòng{' '}
            <Link href="/login" className="text-deep-red-500 hover:underline">
              đăng nhập
            </Link>{' '}
            để xem đơn hàng.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-cream-50">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="flex items-center gap-3 mb-6">
          <Link
            href="/account"
            className="text-charcoal-300 hover:text-charcoal-500 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <h1 className="font-heading text-2xl font-bold text-charcoal-600">
            Lịch sử đơn hàng
          </h1>
        </div>

        {orders.length === 0 ? (
          <div className="p-10 rounded-2xl bg-white border border-cream-200 text-center">
            <Package className="h-14 w-14 text-charcoal-200 mx-auto mb-4" />
            <p className="font-heading text-lg font-bold text-charcoal-500">
              Chưa có đơn hàng nào
            </p>
            <p className="mt-2 text-charcoal-300 text-sm">
              Khi bạn đặt mua Mystery Box, đơn hàng sẽ hiển thị tại đây.
            </p>
            <Link href="/box" className="inline-block mt-5">
              <span className="text-deep-red-500 text-sm font-medium hover:underline">
                Mua Mystery Box ngay →
              </span>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.order_code}
                className="p-5 rounded-2xl bg-white border border-cream-200 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-cream-100">
                  <div>
                    <p className="font-mono font-bold text-deep-red-600 text-sm">
                      {order.order_code}
                    </p>
                    <p className="text-xs text-charcoal-300">
                      {formatDateTime(order.created_at)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={getOrderBadgeVariant(order.status)} size="sm">
                      {getStatusLabel(order.status)}
                    </Badge>
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      className="inline-flex items-center gap-1 text-xs text-charcoal-500 hover:text-deep-red-500 px-2 py-1 rounded bg-cream-50"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Chi tiết
                    </button>
                  </div>
                </div>
                <div className="pt-3 flex items-center justify-between text-sm">
                  <span className="text-charcoal-500">
                    {order.items.map((i) => `${i.product_name} (×${i.quantity})`).join(', ')}
                  </span>
                  <span className="font-heading font-bold text-charcoal-700 shrink-0 ml-4">
                    {formatPrice(order.total_amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={`Đơn hàng ${selectedOrder?.order_code || ''}`}
      >
        {selectedOrder && (
          <div className="space-y-4 text-sm">
            <div className="p-4 rounded-xl bg-cream-50 border border-cream-200 space-y-1 text-charcoal-600">
              <p><strong>Người nhận:</strong> {selectedOrder.customer_name}</p>
              <p><strong>SĐT:</strong> {selectedOrder.customer_phone}</p>
              <p><strong>Địa chỉ:</strong> {selectedOrder.shipping_address}{selectedOrder.shipping_city ? `, ${selectedOrder.shipping_city}` : ''}</p>
              <p><strong>Thanh toán:</strong> {selectedOrder.payment_method === 'cod' ? 'COD' : 'Chuyển khoản'}</p>
            </div>
            <div className="space-y-2">
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-charcoal-600">
                  <span>{item.product_name} × {item.quantity}</span>
                  <span className="font-medium">{formatPrice(item.subtotal)}</span>
                </div>
              ))}
              <div className="flex justify-between text-charcoal-400 border-t border-cream-100 pt-2">
                <span>Phí vận chuyển</span>
                <span>{formatPrice(selectedOrder.shipping_fee)}</span>
              </div>
              <div className="flex justify-between font-bold text-deep-red-600 text-base">
                <span>Tổng cộng</span>
                <span>{formatPrice(selectedOrder.total_amount)}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
