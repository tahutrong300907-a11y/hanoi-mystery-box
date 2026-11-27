'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { createClient } from '@/lib/supabase-client';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/Button';

const forgotSchema = z.object({
  email: z.string().email('Email không hợp lệ'),
});

type ForgotFormData = z.infer<typeof forgotSchema>;

export default function ForgotPasswordPage() {
  const { isDemoAuth } = useAuth();
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotFormData>({
    resolver: zodResolver(forgotSchema),
  });

  const onSubmit = async (data: ForgotFormData) => {
    setErrorMsg('');
    if (isDemoAuth) {
      setSent(true);
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
      redirectTo: `${window.location.origin}/account/settings?update=password`,
    });
    if (error) {
      setErrorMsg('Không thể gửi email đặt lại mật khẩu. Vui lòng thử lại.');
    } else {
      setSent(true);
    }
  };

  if (sent) {
    return (
      <div className="text-center py-4">
        <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-3" />
        <h1 className="font-heading text-xl font-bold text-charcoal-600">
          Đã gửi hướng dẫn khôi phục
        </h1>
        <p className="mt-3 text-charcoal-400 text-sm">
          {isDemoAuth
            ? 'Trong chế độ trải nghiệm cục bộ, bạn có thể dùng tài khoản mẫu demo@hanoimysterybox.vn (mật khẩu: password123).'
            : 'Vui lòng kiểm tra hộp thư đến (hoặc thư rác) để đặt lại mật khẩu.'}
        </p>
        <Link href="/login" className="inline-block mt-6">
          <Button variant="primary">Quay lại đăng nhập</Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="text-center mb-6">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-deep-red-50 text-deep-red-500 mb-3">
          <Mail className="h-6 w-6" />
        </div>
        <h1 className="font-heading text-2xl font-bold text-charcoal-600">
          Quên mật khẩu
        </h1>
        <p className="mt-2 text-charcoal-400 text-sm">
          Nhập email đã đăng ký để nhận liên kết đặt lại mật khẩu
        </p>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
            Email *
          </label>
          <input
            {...register('email')}
            type="email"
            placeholder="email@example.com"
            className="w-full px-4 py-3 rounded-xl border border-cream-300 text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>
        <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" /> Đang gửi...
            </>
          ) : (
            'Gửi liên kết đặt lại'
          )}
        </Button>
      </form>

      <div className="mt-6 text-center">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-sm text-deep-red-500 font-medium hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại đăng nhập
        </Link>
      </div>
    </>
  );
}
