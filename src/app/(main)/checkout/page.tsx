'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  CreditCard,
  Banknote,
  Loader2,
} from 'lucide-react';
import { checkoutFormSchema, type CheckoutFormData } from '@/lib/validations';
import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/components/ui/Toast';
import { Button } from '@/components/ui/Button';
import { assetUrl, formatPrice, generateOrderCode } from '@/lib/utils';
import { SHIPPING_FEE } from '@/constants';
import { saveLocalOrder } from '@/lib/local-store';

const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, subtotal, clearCart } = useCart();
  const { user, profile } = useAuth();
  const { addToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: { shipping_city: 'Hà Nội', payment_method: 'cod' },
  });

  useEffect(() => {
    if (profile?.full_name) setValue('customer_name', profile.full_name);
    if (profile?.phone) setValue('customer_phone', profile.phone);
    if (user?.email) setValue('customer_email', user.email);
  }, [profile, user, setValue]);

  const paymentMethod = watch('payment_method');
  const shippingCity = watch('shipping_city');
  const shippingFee =
    shippingCity === 'Hà Nội' ? SHIPPING_FEE.hanoi : SHIPPING_FEE.other;
  const total = subtotal + shippingFee;

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) return;
    setIsSubmitting(true);

    try {
      const orderCode = generateOrderCode();
      const payloadItems = items.map((item) => ({
        product_id: item.product.id,
        product_name: item.product.name,
        quantity: item.quantity,
        unit_price: item.product.price || 0,
      }));

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let result: any = {};

      if (!IS_STATIC_EXPORT) {
        try {
          const response = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...data,
              items: payloadItems,
              order_code: orderCode,
            }),
          });
          const isJson = response.headers.get('content-type')?.includes('application/json');
          if (isJson) {
            result = await response.json();
            if (!response.ok) {
              addToast({
                variant: 'error',
                title: 'Đặt hàng chưa thành công',
                description: result.error || 'Vui lòng kiểm tra lại thông tin.',
              });
              return;
            }
          }
        } catch {
          // Offline / static host fallback: continue saving order locally
        }
      }

      const confirmedCode = result.order_code || orderCode;

      // Save to local order store for immediate order history & confirmation view
      saveLocalOrder({
        id: result.order_id || `ord-${Date.now()}`,
        order_code: confirmedCode,
        user_email: user?.email || data.customer_email,
        customer_name: data.customer_name,
        customer_phone: data.customer_phone,
        customer_email: data.customer_email,
        shipping_address: data.shipping_address,
        shipping_district: data.shipping_district,
        shipping_city: data.shipping_city,
        payment_method: data.payment_method,
        note: data.note,
        subtotal: result.subtotal ?? subtotal,
        shipping_fee: result.shipping_fee ?? shippingFee,
        total_amount: result.total_amount ?? total,
        status: 'pending',
        payment_status: 'pending',
        items:
          result.items ||
          payloadItems.map((i) => ({
            ...i,
            subtotal: i.unit_price * i.quantity,
          })),
        created_at: new Date().toISOString(),
      });

      clearCart();
      router.push(`/checkout/success?code=${encodeURIComponent(confirmedCode)}`);
    } catch {
      addToast({
        variant: 'error',
        title: 'Lỗi kết nối',
        description: 'Không thể kết nối máy chủ. Vui lòng thử lại.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-20 lg:pt-24 min-h-screen bg-cream-50">
        <div className="mx-auto max-w-lg px-4 py-20 text-center">
          <ShoppingBag className="h-16 w-16 text-charcoal-200 mx-auto mb-6" />
          <h1 className="font-heading text-2xl font-bold text-charcoal-600">
            Giỏ hàng trống
          </h1>
          <p className="mt-3 text-charcoal-400">
            Bạn chưa thêm sản phẩm nào vào giỏ hàng.
          </p>
          <Link href="/box">
            <Button variant="primary" size="lg" className="mt-6">
              Xem Mystery Box
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-cream-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-heading text-3xl font-bold text-charcoal-600 mb-8">
          Đặt hàng
        </h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Cart items */}
              <div className="p-6 rounded-xl bg-white border border-cream-200">
                <h2 className="font-heading text-lg font-bold text-charcoal-600 mb-4">
                  Giỏ hàng ({items.length} sản phẩm)
                </h2>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-4 p-4 rounded-lg bg-cream-50 border border-cream-200"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-charcoal-700 flex items-center justify-center flex-shrink-0">
                        <img
                          src={assetUrl(item.product.cover_image || '/images/mystery-box.jpg')}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-charcoal-600 text-sm truncate">
                          {item.product.name}
                        </p>
                        <p className="text-deep-red-500 font-semibold text-xs mt-1">
                          {item.product.price
                            ? formatPrice(item.product.price)
                            : 'Liên hệ'}
                        </p>
                      </div>
                      <div className="flex items-center border border-cream-300 rounded-lg bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="p-1.5 hover:bg-cream-100"
                          aria-label="Giảm"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="p-1.5 hover:bg-cream-100"
                          aria-label="Tăng"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.product.id)}
                        className="text-charcoal-300 hover:text-red-500 transition-colors"
                        aria-label="Xóa"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Customer info */}
              <div className="p-6 rounded-xl bg-white border border-cream-200">
                <h2 className="font-heading text-lg font-bold text-charcoal-600 mb-4">
                  Thông tin nhận hàng
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                      Họ tên *
                    </label>
                    <input
                      {...register('customer_name')}
                      placeholder="Nguyễn Văn A"
                      className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
                    />
                    {errors.customer_name && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.customer_name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                      Số điện thoại *
                    </label>
                    <input
                      {...register('customer_phone')}
                      placeholder="0912345678"
                      className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
                    />
                    {errors.customer_phone && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.customer_phone.message}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                      Email *
                    </label>
                    <input
                      {...register('customer_email')}
                      type="email"
                      placeholder="email@example.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
                    />
                    {errors.customer_email && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.customer_email.message}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                      Địa chỉ giao hàng *
                    </label>
                    <input
                      {...register('shipping_address')}
                      placeholder="Số nhà, tên đường, phường/xã"
                      className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
                    />
                    {errors.shipping_address && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.shipping_address.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                      Tỉnh/Thành phố *
                    </label>
                    <select
                      {...register('shipping_city')}
                      className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
                    >
                      <option value="Hà Nội">Hà Nội</option>
                      <option value="Hồ Chí Minh">TP. Hồ Chí Minh</option>
                      <option value="Đà Nẵng">Đà Nẵng</option>
                      <option value="other">Tỉnh/Thành khác</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                      Quận/Huyện
                    </label>
                    <input
                      {...register('shipping_district')}
                      placeholder="VD: Hoàn Kiếm"
                      className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="p-6 rounded-xl bg-white border border-cream-200">
                <h2 className="font-heading text-lg font-bold text-charcoal-600 mb-4">
                  Phương thức thanh toán
                </h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 rounded-lg border border-cream-200 cursor-pointer hover:bg-cream-50 transition-colors">
                    <input
                      {...register('payment_method')}
                      type="radio"
                      value="cod"
                      className="text-deep-red-500"
                    />
                    <Banknote className="h-5 w-5 text-charcoal-400" />
                    <div>
                      <p className="font-medium text-charcoal-600 text-sm">
                        Thanh toán khi nhận hàng (COD)
                      </p>
                      <p className="text-charcoal-300 text-xs">
                        Thanh toán bằng tiền mặt khi nhận hàng
                      </p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 rounded-lg border border-cream-200 cursor-pointer hover:bg-cream-50 transition-colors">
                    <input
                      {...register('payment_method')}
                      type="radio"
                      value="bank_transfer"
                      className="text-deep-red-500"
                    />
                    <CreditCard className="h-5 w-5 text-charcoal-400" />
                    <div>
                      <p className="font-medium text-charcoal-600 text-sm">
                        Chuyển khoản ngân hàng
                      </p>
                      <p className="text-charcoal-300 text-xs">
                        Thông tin chuyển khoản hiển thị sau khi đặt hàng
                      </p>
                    </div>
                  </label>
                </div>
                {paymentMethod === 'bank_transfer' && (
                  <div className="mt-4 p-4 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-800 space-y-1">
                    <p className="font-semibold">Thông tin chuyển khoản dự kiến:</p>
                    <p>Ngân hàng: Vietcombank · STK: 1029384756 · Chủ TK: HANOI MYSTERY BOX</p>
                    <p className="text-xs text-amber-700">
                      Nội dung: Mã đơn hàng sẽ được cấp ngay ở bước tiếp theo.
                    </p>
                  </div>
                )}
              </div>

              {/* Note */}
              <div className="p-6 rounded-xl bg-white border border-cream-200">
                <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                  Ghi chú đơn hàng
                </label>
                <textarea
                  {...register('note')}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200 resize-none"
                  placeholder="Ghi chú giao hàng hoặc lời nhắn quà tặng (không bắt buộc)"
                />
              </div>
            </div>

            {/* Order summary */}
            <div>
              <div className="sticky top-24 p-6 rounded-xl bg-white border border-cream-200 shadow-sm">
                <h2 className="font-heading text-lg font-bold text-charcoal-600 mb-4">
                  Tổng đơn hàng
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-charcoal-500">
                    <span>Tạm tính</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-charcoal-500">
                    <span>Phí vận chuyển ({shippingCity === 'Hà Nội' ? 'Nội thành HN' : 'Toàn quốc'})</span>
                    <span>{formatPrice(shippingFee)}</span>
                  </div>
                  <div className="border-t border-cream-200 pt-3 flex justify-between font-heading font-bold text-charcoal-600 text-lg">
                    <span>Tổng cộng</span>
                    <span className="text-deep-red-500">{formatPrice(total)}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  className="mt-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin mr-2" /> Đang xử lý...
                    </>
                  ) : (
                    'Xác nhận đặt hàng'
                  )}
                </Button>

                <p className="mt-4 text-xs text-charcoal-300 text-center">
                  Đơn hàng sẽ được nhân viên liên hệ xác nhận trong vòng 24 giờ.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
