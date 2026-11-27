'use client';

import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import Link from 'next/link';
import { INITIAL_REVIEWS, type ReviewItem } from '@/data/hanoi-data';
import { getLocalReviews } from '@/lib/local-store';
import { FadeIn, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? 'fill-golden-500 text-golden-500' : 'text-cream-300'}`}
        />
      ))}
    </div>
  );
}

export function CustomerReviews() {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS.slice(0, 3));

  useEffect(() => {
    const stored = getLocalReviews().filter((r) => r.isApproved);
    if (stored.length > 0) {
      setReviews(stored.slice(0, 3));
    }
  }, []);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-14">
          <span className="text-golden-500 font-medium text-sm tracking-widest uppercase">Cảm nhận</span>
          <h2 className="mt-3 section-heading">Đánh giá từ khách hàng</h2>
          <p className="section-subheading mx-auto">
            Những trải nghiệm từ người đã tham gia hành trình giải mã Hà Nội
          </p>
        </FadeIn>

        <StaggerGroup staggerDelay={0.09} className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <StaggerItem key={review.id} className="h-full">
              <div className="h-full p-6 rounded-2xl bg-cream-50 border border-cream-200 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <StarRating rating={review.rating} />
                {review.isSample && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-amber-100 text-amber-700 border border-amber-200">
                    Đánh giá mẫu
                  </span>
                )}
              </div>
              <p className="mt-2 text-charcoal-500 text-sm leading-relaxed italic flex-1">
                &ldquo;{review.content}&rdquo;
              </p>
              <div className="mt-4 pt-4 border-t border-cream-200 flex items-center justify-between">
                <div>
                  <p className="font-heading font-semibold text-charcoal-600">{review.name}</p>
                  <p className="text-xs text-charcoal-300">
                    {new Date(review.date).toLocaleDateString('vi-VN')} · {review.route}
                  </p>
                </div>
              </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-10 text-center">
          <Link
            href="/reviews"
            className="text-deep-red-500 font-medium hover:text-deep-red-600 link-underline transition-colors"
          >
            Xem tất cả & viết đánh giá →
          </Link>
        </div>
      </div>
    </section>
  );
}
