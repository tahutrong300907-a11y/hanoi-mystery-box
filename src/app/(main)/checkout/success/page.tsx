'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Package, ArrowRight, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { getLocalOrders, type StoredOrder } from '@/lib/local-store';
import { formatPrice } from '@/lib/utils';

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const code = searchParams.get('code') || '';
  const [order, setOrder] = useState<StoredOrder | null>(null);

  useEffect(() => {
    if (!code) return;
    const found = getLocalOrders().find((o) => o.order_code === code);
    if (found) setOrder(found);
  }, [code]);

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-cream-50">
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-green-100 mb-6">
          <CheckCircle2 className="h-12 w-12 text-green-500" />
        </div>
        <h1 className="font-heading text-3xl font-bold text-charcoal-600">
          Đặt hàng thành công!
        </h1>
        <p className="mt-3 text-charcoal-400">
          Cảm ơn bạn đã đặt mua Hanoi Mystery Box. Đơn hàng sẽ được xác nhận qua điện thoại.
        </p>

        {code && (
          <div className="mt-6 p-5 rounded-xl bg-white border border-cream-200 shadow-sm">
            <p className="text-xs uppercase tracking-wider text-charcoal-300">Mã đơn hàng</p>
            <p className="mt-1 font-heading text-2xl font-bold text-deep-red-500 tracking-wider">
              {code}
            </p>
          </div>
        )}

        {order && (
          <div className="mt-5 p-5 rounded-xl bg-white border border-cream-200 text-left space-y-3">
            <h2 className="font-heading font-bold text-charcoal-600 text-sm border-b border-cream-100 pb-2">
              Chi tiết đơn hàng
            </h2>
            <div className="text-xs text-charcoal-500 space-y-1">
              <p><strong>Người nhận:</strong> {order.customer_name} ({order.customer_phone})</p>
              <p><strong>Địa chỉ:</strong> {order.shipping_address}{order.shipping_district ? `, ${order.shipping_district}` : ''}, {order.shipping_city}</p>
              <p><strong>Thanh toán:</strong> {order.payment_method === 'cod' ? 'COD khi nhận hàng' : 'Chuyển khoản ngân hàng'}</p>
            </div>
            <div className="border-t border-cream-100 pt-2 space-y-1.5">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs text-charcoal-600">
                  <span>{item.product_name} × {item.quantity}</span>
                  <span className="font-medium">{formatPrice(item.subtotal)}</span>
                </div>
              ))}
              <div className="flex justify-between text-xs text-charcoal-400 pt-1">
                <span>Phí vận chuyển</span>
                <span>{formatPrice(order.shipping_fee)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-deep-red-600 pt-1 border-t border-cream-100">
                <span>Tổng cộng</span>
                <span>{formatPrice(order.total_amount)}</span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200">
          <p className="text-amber-700 text-sm">
            Nhân viên sẽ liên hệ xác nhận đơn hàng qua số điện thoại bạn đã cung cấp trong vòng 24 giờ.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <Link href="/account/orders">
            <Button variant="outline" size="lg" fullWidth iconLeft={<Package className="h-5 w-5" />}>
              Xem lịch sử đơn hàng
            </Button>
          </Link>
          <Link href="/play?code=HMB-DEMO-2024">
            <Button variant="golden" size="lg" fullWidth iconLeft={<KeyRound className="h-5 w-5" />}>
              Trải nghiệm thử trò chơi giải mã
            </Button>
          </Link>
          <Link href="/">
            <Button variant="primary" size="lg" fullWidth iconRight={<ArrowRight className="h-5 w-5" />}>
              Tiếp tục khám phá
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-28 min-h-screen bg-cream-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-deep-red-500" />
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
