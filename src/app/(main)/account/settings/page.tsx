'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/use-auth';
import { createClient } from '@/lib/supabase-client';
import { useToast } from '@/components/ui/Toast';
import { User, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const profileSchema = z.object({
  full_name: z.string().min(2, 'Họ tên phải có ít nhất 2 ký tự').max(100),
  phone: z
    .string()
    .regex(/^(0|\+84)[0-9]{8,10}$/, 'Số điện thoại không hợp lệ')
    .optional()
    .or(z.literal('')),
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function AccountSettingsPage() {
  const { user, profile, isLoading, isDemoAuth, refreshProfile, updateDemoProfile } =
    useAuth();
  const router = useRouter();
  const { addToast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: profile?.full_name || '',
      phone: profile?.phone || '',
    },
  });

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
  }, [isLoading, user, router]);

  useEffect(() => {
    if (profile) {
      reset({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
      });
    }
  }, [profile, reset]);

  if (isLoading || !user) {
    return (
      <div className="pt-24 min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-deep-red-500" />
      </div>
    );
  }

  const onSubmit = async (data: ProfileForm) => {
    setIsSaving(true);
    try {
      if (isDemoAuth) {
        updateDemoProfile({
          full_name: data.full_name,
          phone: data.phone || null,
        });
        reset(data);
        addToast({
          variant: 'success',
          title: 'Cập nhật thành công!',
          description: 'Thông tin hồ sơ của bạn đã được lưu.',
        });
        return;
      }

      const supabase = createClient();
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: data.full_name,
          phone: data.phone || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      if (error) throw error;
      await refreshProfile();
      reset(data);
      addToast({
        variant: 'success',
        title: 'Cập nhật thông tin thành công!',
      });
    } catch {
      addToast({
        variant: 'error',
        title: 'Không thể cập nhật',
        description: 'Vui lòng thử lại sau.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangePassword = async () => {
    setIsChangingPassword(true);
    try {
      if (isDemoAuth) {
        addToast({
          variant: 'info',
          title: 'Chế độ Demo cục bộ',
          description: 'Kết nối Supabase để kích hoạt gửi email đổi mật khẩu thật.',
        });
        return;
      }

      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(user.email!, {
        redirectTo: `${window.location.origin}/account/settings?update=password`,
      });
      if (error) throw error;
      addToast({
        variant: 'success',
        title: 'Đã gửi email đổi mật khẩu',
        description: 'Vui lòng kiểm tra hộp thư của bạn.',
      });
    } catch {
      addToast({
        variant: 'error',
        title: 'Không thể gửi email đổi mật khẩu.',
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-cream-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <Link
          href="/account"
          className="inline-flex items-center gap-2 text-charcoal-500 hover:text-deep-red-600 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại tài khoản
        </Link>

        <h1 className="font-heading text-3xl text-charcoal-800 mb-2">
          Cài đặt tài khoản
        </h1>
        <p className="text-charcoal-500 mb-8">
          Cập nhật thông tin cá nhân và bảo mật
        </p>

        <div className="bg-white rounded-2xl shadow-sm border border-cream-200 overflow-hidden mb-6">
          <div className="p-6 border-b border-cream-100">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-deep-red-600" />
              <h2 className="font-heading text-xl text-charcoal-800">
                Thông tin cá nhân
              </h2>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 rounded-full bg-deep-red-100 flex items-center justify-center relative">
                <span className="text-2xl font-heading text-deep-red-700 font-bold">
                  {(profile?.full_name || user.email || 'U')[0].toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-medium text-charcoal-800">
                  {profile?.full_name || 'Chưa cập nhật'}
                </p>
                <p className="text-sm text-charcoal-500">{user.email}</p>
                <p className="text-xs text-charcoal-400 mt-1">
                  Vai trò: {profile?.role === 'admin' ? 'Quản trị viên' : 'Thành viên'}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-charcoal-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={user.email || ''}
                  disabled
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-cream-50 text-charcoal-500 cursor-not-allowed"
                />
                <p className="text-xs text-charcoal-400 mt-1">
                  Email không thể thay đổi
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal-700 mb-1">
                  Họ và tên <span className="text-deep-red-600">*</span>
                </label>
                <input
                  {...register('full_name')}
                  type="text"
                  placeholder="Nguyễn Văn A"
                  className={`w-full px-4 py-3 rounded-xl border transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red-300 ${
                    errors.full_name
                      ? 'border-red-400 bg-red-50'
                      : 'border-cream-300 bg-white focus:border-deep-red-400'
                  }`}
                />
                {errors.full_name && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.full_name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-charcoal-700 mb-1">
                  Số điện thoại
                </label>
                <input
                  {...register('phone')}
                  type="tel"
                  placeholder="0901234567"
                  className={`w-full px-4 py-3 rounded-xl border transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red-300 ${
                    errors.phone
                      ? 'border-red-400 bg-red-50'
                      : 'border-cream-300 bg-white focus:border-deep-red-400'
                  }`}
                />
                {errors.phone && (
                  <p className="text-sm text-red-600 mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={isSaving || !isDirty}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-deep-red-600 text-white rounded-xl font-medium hover:bg-deep-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Save className="w-4 h-4" />
                  {isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-cream-200 overflow-hidden">
          <div className="p-6 border-b border-cream-100">
            <h2 className="font-heading text-xl text-charcoal-800">Bảo mật</h2>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-charcoal-800">Mật khẩu</p>
                <p className="text-sm text-charcoal-500 mt-0.5">
                  Nhận email hướng dẫn thay đổi mật khẩu
                </p>
              </div>
              <button
                type="button"
                onClick={handleChangePassword}
                disabled={isChangingPassword}
                className="px-5 py-2.5 border-2 border-charcoal-800 text-charcoal-800 rounded-xl font-medium hover:bg-charcoal-800 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
              >
                {isChangingPassword ? 'Đang gửi...' : 'Đổi mật khẩu'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
