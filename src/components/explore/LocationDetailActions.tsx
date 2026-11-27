'use client';

import { Share2, Check, MapPin } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import DynamicMap from '@/components/map/DynamicMap';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

export function LocationMiniMap({
  slug,
  lat,
  lng,
}: {
  slug: string;
  lat: number;
  lng: number;
}) {
  return (
    <div>
      <div className="h-[320px] rounded-xl overflow-hidden border border-cream-300 shadow-sm">
        <DynamicMap focusSlug={slug} center={[lat, lng]} zoom={15} />
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-charcoal-400">
        <span className="flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5 text-deep-red-500" />
          Tọa độ: {lat.toFixed(4)}, {lng.toFixed(4)}
        </span>
        <Link href={`/map?lat=${lat}&lng=${lng}&slug=${slug}`}>
          <Button variant="outline" size="sm">
            Mở bản đồ toàn màn hình
          </Button>
        </Link>
      </div>
    </div>
  );
}

export function LocationShareButton({ name }: { name: string }) {
  const [copied, setCopied] = useState(false);
  const { addToast } = useToast();

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${name} | Hanoi Mystery Box`,
          text: `Khám phá địa danh ${name} cùng Hanoi Mystery Box`,
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      addToast({
        variant: 'success',
        title: 'Đã sao chép liên kết',
        description: `Liên kết đến ${name} đã được lưu vào bộ nhớ tạm.`,
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      addToast({
        variant: 'info',
        title: 'Chia sẻ địa danh',
        description: 'Bạn có thể sao chép đường dẫn từ thanh địa chỉ trình duyệt.',
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="flex items-center gap-2 text-charcoal-500 hover:text-deep-red-500 transition-colors text-sm font-medium"
    >
      {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
      {copied ? 'Đã sao chép liên kết!' : 'Chia sẻ địa danh này'}
    </button>
  );
}
