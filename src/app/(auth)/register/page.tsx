'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { Eye, EyeOff, Loader2, CheckCircle2 } from 'lucide-react';
import { registerFormSchema, type RegisterFormData } from '@/lib/validations';
import { createClient } from '@/lib/supabase-client';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/Button';

export default function RegisterPage() {
  const { isDemoAuth, registerDemo } = useAuth();
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState('');
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerFormSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setAuthError('');

    if (isDemoAuth) {
      const { error } = await registerDemo({
        email: data.email,
        full_name: data.full_name,
        phone: data.phone,
        password: data.password,
      });
      if (error) {
        setAuthError(error);
      } else {
        setSuccess(true);
      }
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: { data: { full_name: data.full_name, phone: data.phone } },
    });
    if (error) {
      setAuthError(
        error.message === 'User already registered'
          ? 'Email này đã được đăng ký.'
          : error.message
      );
    } else {
      setSuccess(true);
    }
  };

  if (success)
    return (
      <div className="text-center py-4">
        <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-3" />
        <h2 className="font-heading text-xl font-bold text-charcoal-600">
          Đăng ký thành công!
        </h2>
        <p className="mt-3 text-charcoal-400 text-sm">
          {isDemoAuth
            ? 'Tài khoản của bạn đã sẵn sàng. Hãy đăng nhập ngay để trải nghiệm.'
            : 'Vui lòng kiểm tra email để xác nhận tài khoản trước khi đăng nhập.'}
        </p>
        <Link href="/login">
          <Button variant="primary" className="mt-5">
            Đăng nhập ngay
          </Button>
        </Link>
      </div>
    );

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-charcoal-600 text-center mb-2">
        Tạo tài khoản
      </h1>
      <p className="text-charcoal-300 text-sm text-center mb-7">
        Tham gia cùng Hanoi Mystery Box
      </p>

      {authError && (
        <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
            Họ tên *
          </label>
          <input
            {...register('full_name')}
            className="w-full px-4 py-3 rounded-xl border border-cream-300 text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
          />
          {errors.full_name && (
            <p className="mt-1 text-xs text-red-500">{errors.full_name.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
            Email *
          </label>
          <input
            {...register('email')}
            type="email"
            className="w-full px-4 py-3 rounded-xl border border-cream-300 text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
            Số điện thoại
          </label>
          <input
            {...register('phone')}
            type="tel"
            className="w-full px-4 py-3 rounded-xl border border-cream-300 text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
            Mật khẩu *
          </label>
          <div className="relative">
            <input
              {...register('password')}
              type={showPass ? 'text' : 'password'}
              className="w-full px-4 py-3 pr-11 rounded-xl border border-cream-300 text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-300"
            >
              {showPass ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
            Xác nhận mật khẩu *
          </label>
          <input
            {...register('confirmPassword')}
            type="password"
            className="w-full px-4 py-3 rounded-xl border border-cream-300 text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-xs text-red-500">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              Đang tạo...
            </>
          ) : (
            'Tạo tài khoản'
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-charcoal-400">
        Đã có tài khoản?{' '}
        <Link href="/login" className="text-deep-red-500 font-medium hover:underline">
          Đăng nhập
        </Link>
      </p>
      <p className="mt-3 text-center text-xs text-charcoal-300">
        Bằng cách đăng ký, bạn đồng ý với{' '}
        <Link href="/terms" className="text-deep-red-400 hover:underline">
          Điều khoản dịch vụ
        </Link>{' '}
        và{' '}
        <Link href="/privacy" className="text-deep-red-400 hover:underline">
          Chính sách quyền riêng tư
        </Link>
        .
      </p>
    </>
  );
}
