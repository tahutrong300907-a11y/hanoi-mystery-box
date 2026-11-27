'use client';

import { Suspense, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Eye, EyeOff, Loader2, ShieldCheck, UserCheck } from 'lucide-react';
import { loginFormSchema, type LoginFormData } from '@/lib/validations';
import { createClient } from '@/lib/supabase-client';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/Button';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '';
  const { isDemoAuth, signInDemo } = useAuth();

  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState('');
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginFormSchema),
  });

  const performLogin = async (email: string, password: string) => {
    setAuthError('');

    if (isDemoAuth) {
      const { error } = await signInDemo(email, password);
      if (error) {
        setAuthError(error);
        return;
      }
      const target =
        redirectPath ||
        (email.toLowerCase().includes('admin') ? '/admin' : '/account');
      router.push(target);
      router.refresh();
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setAuthError(
        error.message === 'Invalid login credentials'
          ? 'Email hoặc mật khẩu không đúng.'
          : error.message
      );
    } else {
      router.push(redirectPath || '/account');
      router.refresh();
    }
  };

  const onSubmit = async (data: LoginFormData) => {
    await performLogin(data.email, data.password);
  };

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-charcoal-600 text-center mb-2">
        Đăng nhập
      </h1>
      <p className="text-charcoal-300 text-sm text-center mb-7">
        Chào mừng trở lại Hanoi Mystery Box!
      </p>

      {authError && (
        <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
            Email
          </label>
          <input
            {...register('email')}
            type="email"
            autoComplete="email"
            placeholder="email@example.com"
            className="w-full px-4 py-3 rounded-xl border border-cream-300 text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200 focus:border-deep-red-400"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-500 mb-1.5">
            Mật khẩu
          </label>
          <div className="relative">
            <input
              {...register('password')}
              type={showPass ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••"
              className="w-full px-4 py-3 pr-11 rounded-xl border border-cream-300 text-charcoal-600 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200 focus:border-deep-red-400"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-300 hover:text-charcoal-500"
              aria-label="Hiện/ẩn mật khẩu"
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
        <div className="text-right">
          <Link
            href="/forgot-password"
            className="text-xs text-deep-red-500 hover:underline"
          >
            Quên mật khẩu?
          </Link>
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
              Đang đăng nhập...
            </>
          ) : (
            'Đăng nhập'
          )}
        </Button>
      </form>

      {isDemoAuth && (
        <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2.5">
          <p className="text-xs font-semibold text-amber-800">
            Đăng nhập nhanh (Chế độ trải nghiệm cục bộ):
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setValue('email', 'demo@hanoimysterybox.vn');
                setValue('password', 'password123');
                performLogin('demo@hanoimysterybox.vn', 'password123');
              }}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-amber-300 text-xs font-medium text-charcoal-600 hover:border-deep-red-400 hover:text-deep-red-600 transition-colors"
            >
              <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
              Người chơi
            </button>
            <button
              type="button"
              onClick={() => {
                setValue('email', 'admin@hanoimysterybox.vn');
                setValue('password', 'admin123');
                performLogin('admin@hanoimysterybox.vn', 'admin123');
              }}
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-amber-300 text-xs font-medium text-charcoal-600 hover:border-deep-red-400 hover:text-deep-red-600 transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-deep-red-600" />
              Quản trị Admin
            </button>
          </div>
        </div>
      )}

      <p className="mt-6 text-center text-sm text-charcoal-400">
        Chưa có tài khoản?{' '}
        <Link
          href="/register"
          className="text-deep-red-500 font-medium hover:underline"
        >
          Đăng ký ngay
        </Link>
      </p>
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="py-10 text-center text-sm text-charcoal-400">Đang tải...</div>}>
      <LoginContent />
    </Suspense>
  );
}
