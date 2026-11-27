'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  CheckCircle2,
  Loader2,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { contactFormSchema, type ContactFormData } from '@/lib/validations';
import { Button } from '@/components/ui/Button';
import { PageBanner } from '@/components/layout/PageBanner';
import { useToast } from '@/components/ui/Toast';
import { SITE_CONFIG } from '@/constants';
import { addLocalMessage } from '@/lib/local-store';

const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    document.title = 'Liên hệ | Hanoi Mystery Box';
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      if (!IS_STATIC_EXPORT) {
        try {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
          });
          const isJson = res.headers.get('content-type')?.includes('application/json');
          if (isJson && !res.ok) {
            const result = await res.json();
            addToast({
              variant: 'error',
              title: 'Gửi thất bại',
              description: result.error || 'Vui lòng thử lại sau.',
            });
            return;
          }
        } catch {
          // Static / offline fallback
        }
      }

      addLocalMessage({
        id: `msg-${Date.now()}`,
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
        status: 'unread',
        created_at: new Date().toISOString(),
      });
      setSubmitted(true);
      reset();
      addToast({
        variant: 'success',
        title: 'Đã gửi tin nhắn!',
        description: 'Chúng tôi sẽ phản hồi bạn trong vòng 24 giờ.',
      });
    } catch {
      addToast({
        variant: 'error',
        title: 'Lỗi kết nối',
        description: 'Không thể gửi tin nhắn lúc này.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-16 lg:pt-20">
      <PageBanner
        eyebrow="Hỗ trợ khách hàng"
        title="Liên hệ với chúng tôi"
        subtitle="Chúng tôi luôn sẵn sàng lắng nghe góp ý, hỗ trợ đặt hộp và tư vấn hành trình khám phá Hà Nội"
        breadcrumbs={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Liên hệ' },
        ]}
        backgroundImage="/images/o-quan-chuong.jpg"
      />

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <h2 className="font-heading text-2xl font-bold text-charcoal-600 mb-6">
                Gửi tin nhắn
              </h2>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-green-50 border border-green-200 text-center">
                  <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="font-heading text-xl font-bold text-charcoal-600">
                    Gửi thành công!
                  </h3>
                  <p className="mt-2 text-charcoal-400">
                    Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong vòng 24 giờ làm việc.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-5"
                    onClick={() => setSubmitted(false)}
                  >
                    Gửi tin khác
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                        Họ tên *
                      </label>
                      <input
                        {...register('name')}
                        className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-white text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
                        placeholder="Nguyễn Văn A"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                        Email *
                      </label>
                      <input
                        {...register('email')}
                        type="email"
                        className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-white text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
                        placeholder="email@example.com"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                      Số điện thoại
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-white text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
                      placeholder="0329 854 509"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                      Tiêu đề *
                    </label>
                    <input
                      {...register('subject')}
                      className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-white text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
                      placeholder="Hỏi về sản phẩm Mystery Box"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
                      Nội dung *
                    </label>
                    <textarea
                      {...register('message')}
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-white text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200 resize-none"
                      placeholder="Nội dung câu hỏi hoặc phản hồi của bạn..."
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
                    )}
                  </div>
                  <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin mr-2" />
                        Đang gửi...
                      </>
                    ) : (
                      'Gửi tin nhắn'
                    )}
                  </Button>
                </form>
              )}
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="p-6 rounded-2xl bg-cream-50 border border-cream-200">
                <h3 className="font-heading text-lg font-bold text-charcoal-600 mb-5">
                  Thông tin liên hệ
                </h3>
                <div className="space-y-4">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center gap-3 text-charcoal-500 hover:text-deep-red-500 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-deep-red-50 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-deep-red-500" />
                    </div>
                    <div>
                      <p className="text-xs text-charcoal-300">Email</p>
                      <p className="text-sm font-medium">{SITE_CONFIG.email}</p>
                    </div>
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-3 text-charcoal-500 hover:text-deep-red-500 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-deep-red-50 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-deep-red-500" />
                    </div>
                    <div>
                      <p className="text-xs text-charcoal-300">Điện thoại</p>
                      <p className="text-sm font-medium">{SITE_CONFIG.phone}</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 text-charcoal-500">
                    <div className="w-10 h-10 rounded-lg bg-deep-red-50 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-deep-red-500" />
                    </div>
                    <div>
                      <p className="text-xs text-charcoal-300">Địa chỉ</p>
                      <p className="text-sm font-medium">{SITE_CONFIG.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-charcoal-500">
                    <div className="w-10 h-10 rounded-lg bg-deep-red-50 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-deep-red-500" />
                    </div>
                    <div>
                      <p className="text-xs text-charcoal-300">Giờ làm việc</p>
                      <p className="text-sm font-medium">T2–CN: 8:00 – 21:00</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-cream-50 border border-cream-200">
                <h3 className="font-heading text-lg font-bold text-charcoal-600 mb-4">
                  Mạng xã hội &amp; Kết nối nhanh
                </h3>
                <div className="space-y-3">
                  <a
                    href={SITE_CONFIG.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-cream-300 text-charcoal-600 hover:bg-deep-red-50 hover:text-deep-red-600 hover:border-deep-red-200 transition-all group"
                  >
                    <span className="flex items-center gap-3 font-medium text-sm">
                      <span className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                        <Facebook className="h-5 w-5" />
                      </span>
                      Facebook chính thức
                    </span>
                    <ExternalLink className="h-4 w-4 text-charcoal-300 group-hover:text-deep-red-500" />
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-cream-300 text-charcoal-600 hover:bg-deep-red-50 hover:text-deep-red-600 hover:border-deep-red-200 transition-all group"
                  >
                    <span className="flex items-center gap-3 font-medium text-sm">
                      <span className="w-9 h-9 rounded-lg bg-deep-red-50 text-deep-red-500 flex items-center justify-center">
                        <Mail className="h-5 w-5" />
                      </span>
                      {SITE_CONFIG.email}
                    </span>
                    <ExternalLink className="h-4 w-4 text-charcoal-300 group-hover:text-deep-red-500" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
