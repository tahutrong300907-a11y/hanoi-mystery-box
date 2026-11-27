'use client';

import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Star, ThumbsUp, MessageSquarePlus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { PageBanner } from '@/components/layout/PageBanner';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/hooks/use-auth';
import { reviewFormSchema, type ReviewFormData } from '@/lib/validations';
import { INITIAL_REVIEWS, INITIAL_ROUTES, type ReviewItem } from '@/data/hanoi-data';
import {
  addLocalReview,
  getHelpfulVotes,
  getLocalReviews,
  toggleHelpfulVote,
} from '@/lib/local-store';

const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'lg' }) {
  const cls = size === 'lg' ? 'h-6 w-6' : 'h-4 w-4';
  return (
    <div className="flex gap-0.5 justify-center">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`${cls} ${i < rating ? 'fill-golden-500 text-golden-500' : 'text-cream-300'}`}
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [votedIds, setVotedIds] = useState<string[]>([]);
  const [filter, setFilter] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { user, profile } = useAuth();
  const { addToast } = useToast();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: {
      rating: 5,
      reviewer_name: '',
      reviewer_email: '',
      route_name: INITIAL_ROUTES[0].name,
      title: '',
      content: '',
    },
  });

  const selectedRating = watch('rating');

  useEffect(() => {
    document.title = 'Đánh giá khách hàng | Hanoi Mystery Box';
    setReviews(getLocalReviews().filter((r) => r.isApproved));
    setVotedIds(getHelpfulVotes());
  }, []);

  useEffect(() => {
    if (profile?.full_name) setValue('reviewer_name', profile.full_name);
    if (user?.email) setValue('reviewer_email', user.email);
  }, [profile, user, setValue]);

  const ratingStats = useMemo(() => {
    const total = reviews.length || 1;
    return [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter((r) => r.rating === stars).length;
      return {
        stars,
        count,
        percent: Math.round((count / total) * 100),
      };
    });
  }, [reviews]);

  const filtered = filter ? reviews.filter((r) => r.rating === filter) : reviews;
  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : '5.0';

  const handleHelpful = (id: string) => {
    const res = toggleHelpfulVote(id);
    setReviews(res.reviews.filter((r) => r.isApproved));
    setVotedIds(res.votedIds);
  };

  const onSubmitReview = async (data: ReviewFormData) => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let result: any = {};

      if (!IS_STATIC_EXPORT) {
        try {
          const res = await fetch('/api/reviews', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
          });
          const isJson = res.headers.get('content-type')?.includes('application/json');
          if (isJson) {
            result = await res.json();
            if (!res.ok) {
              addToast({
                variant: 'error',
                title: 'Không thể gửi đánh giá',
                description: result.error || 'Vui lòng thử lại.',
              });
              return;
            }
          }
        } catch {
          // Static / offline fallback
        }
      }

      const newReview: ReviewItem = result.review || {
        id: `rev-${Date.now()}`,
        name: data.reviewer_name,
        rating: data.rating,
        title: data.title,
        content: data.content,
        date: new Date().toISOString().split('T')[0],
        route: data.route_name || INITIAL_ROUTES[0].name,
        isSample: false,
        isApproved: true,
        helpfulCount: 0,
      };

      const updated = addLocalReview(newReview).filter((r) => r.isApproved);
      setReviews(updated);
      setModalOpen(false);
      reset({
        rating: 5,
        reviewer_name: profile?.full_name || '',
        reviewer_email: user?.email || '',
        route_name: INITIAL_ROUTES[0].name,
        title: '',
        content: '',
      });
      addToast({
        variant: 'success',
        title: 'Đã gửi đánh giá!',
        description: result.message || 'Cảm ơn bạn đã chia sẻ trải nghiệm.',
      });
    } catch {
      addToast({
        variant: 'error',
        title: 'Lỗi kết nối',
        description: 'Không thể kết nối máy chủ.',
      });
    }
  };

  return (
    <div className="pt-16 lg:pt-20">
      <PageBanner
        eyebrow="Cộng đồng khám phá"
        title="Đánh giá từ khách hàng"
        subtitle="Những trải nghiệm thực tế và cảm nhận từ cộng đồng đã tham gia Hanoi Mystery Box"
        breadcrumbs={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Đánh giá' },
        ]}
        backgroundImage="/images/pho-co-am-thuc.jpg"
        actions={
          <Button variant="golden" size="md" onClick={() => setModalOpen(true)}>
            Viết đánh giá ngay
          </Button>
        }
      />

      <section className="py-12 bg-white border-b border-cream-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="text-center">
              <p className="font-heading text-7xl font-bold text-charcoal-600">{avg}</p>
              <StarRating rating={Math.round(parseFloat(avg))} size="lg" />
              <p className="mt-2 text-charcoal-400 text-sm">{reviews.length} đánh giá</p>
            </div>
            <div className="space-y-3">
              {ratingStats.map((stat) => (
                <button
                  key={stat.stars}
                  type="button"
                  onClick={() => setFilter(filter === stat.stars ? null : stat.stars)}
                  className="w-full flex items-center gap-3 hover:opacity-80 transition-opacity"
                >
                  <span className="w-6 text-sm text-charcoal-400 text-right">{stat.stars}</span>
                  <Star className="h-4 w-4 fill-golden-400 text-golden-400 flex-shrink-0" />
                  <div className="flex-1 h-2.5 bg-cream-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-golden-400 rounded-full transition-all"
                      style={{ width: `${stat.percent}%` }}
                    />
                  </div>
                  <span className="w-6 text-sm text-charcoal-300">{stat.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-cream-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {filter && (
            <div className="mb-6 flex items-center gap-3">
              <span className="text-sm text-charcoal-400">Đang lọc: {filter} sao</span>
              <button
                type="button"
                onClick={() => setFilter(null)}
                className="text-xs text-deep-red-500 hover:underline font-medium"
              >
                Xóa lọc
              </button>
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="p-10 rounded-2xl bg-white border border-cream-200 text-center text-charcoal-400">
              Chưa có đánh giá nào ở mức {filter} sao.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((review) => {
                const isVoted = votedIds.includes(review.id);
                return (
                  <div
                    key={review.id}
                    className="p-6 rounded-2xl bg-white border border-cream-200 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <StarRating rating={review.rating} />
                      {review.isSample && (
                        <Badge variant="warning" size="sm">
                          Đánh giá mẫu
                        </Badge>
                      )}
                    </div>
                    {review.title && (
                      <h3 className="font-heading font-bold text-charcoal-600 text-base mb-1">
                        {review.title}
                      </h3>
                    )}
                    <p className="text-charcoal-500 text-sm leading-relaxed italic flex-1">
                      &ldquo;{review.content}&rdquo;
                    </p>
                    <div className="mt-4 pt-4 border-t border-cream-100 flex items-center justify-between">
                      <div>
                        <p className="font-heading font-semibold text-charcoal-600 text-sm">
                          {review.name}
                        </p>
                        <p className="text-xs text-charcoal-300">
                          {new Date(review.date).toLocaleDateString('vi-VN')} · {review.route}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleHelpful(review.id)}
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-colors ${
                          isVoted
                            ? 'bg-deep-red-50 text-deep-red-600 font-medium'
                            : 'text-charcoal-400 hover:bg-cream-100'
                        }`}
                      >
                        <ThumbsUp className="h-3.5 w-3.5" />
                        Hữu ích ({review.helpfulCount})
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Write review CTA */}
          <div className="mt-12 p-8 rounded-2xl bg-white border border-cream-200 text-center">
            <MessageSquarePlus className="h-10 w-10 text-golden-500 mx-auto mb-3" />
            <h3 className="font-heading text-xl font-bold text-charcoal-600">
              Chia sẻ trải nghiệm của bạn
            </h3>
            <p className="mt-2 text-charcoal-400 text-sm">
              Đã tham gia Hanoi Mystery Box? Hãy để lại đánh giá để giúp cộng đồng khám phá Hà Nội.
            </p>
            <Button
              variant="primary"
              size="md"
              className="mt-5"
              onClick={() => setModalOpen(true)}
            >
              Viết đánh giá ngay
            </Button>
          </div>
        </div>
      </section>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Viết đánh giá trải nghiệm"
        size="md"
      >
        <form onSubmit={handleSubmit(onSubmitReview)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-charcoal-600 mb-2">
              Đánh giá của bạn
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setValue('rating', star)}
                  className="p-1 hover:scale-110 transition-transform"
                  aria-label={`${star} sao`}
                >
                  <Star
                    className={`h-7 w-7 ${
                      star <= selectedRating
                        ? 'fill-golden-500 text-golden-500'
                        : 'text-cream-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-charcoal-600 mb-1">
                Họ tên *
              </label>
              <input
                {...register('reviewer_name')}
                placeholder="Nguyễn Văn A"
                className="w-full px-3.5 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
              />
              {errors.reviewer_name && (
                <p className="mt-1 text-xs text-red-500">{errors.reviewer_name.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal-600 mb-1">
                Hành trình đã chơi
              </label>
              <select
                {...register('route_name')}
                className="w-full px-3.5 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
              >
                {INITIAL_ROUTES.map((r) => (
                  <option key={r.slug} value={r.name}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal-600 mb-1">
              Tiêu đề ngắn
            </label>
            <input
              {...register('title')}
              placeholder="VD: Trải nghiệm cuối tuần cực vui!"
              className="w-full px-3.5 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal-600 mb-1">
              Nội dung đánh giá *
            </label>
            <textarea
              {...register('content')}
              rows={4}
              placeholder="Chia sẻ cảm nhận về hộp bí ẩn, câu đố và các địa danh..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-cream-300 text-sm focus:outline-none focus:ring-2 focus:ring-deep-red-200 resize-none"
            />
            {errors.content && (
              <p className="mt-1 text-xs text-red-500">{errors.content.message}</p>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Hủy
            </Button>
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" /> Đang gửi...
                </>
              ) : (
                'Gửi đánh giá'
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
