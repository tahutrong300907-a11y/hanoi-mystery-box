'use client';

import { useEffect, useState } from 'react';
import { Check, EyeOff, Star, Trash2 } from 'lucide-react';
import { AdminTableShell } from '@/components/admin/AdminTableShell';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';
import { INITIAL_REVIEWS, type ReviewItem } from '@/data/hanoi-data';
import { getLocalReviews, saveLocalReviews } from '@/lib/local-store';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [search, setSearch] = useState('');
  const { addToast } = useToast();

  useEffect(() => {
    setReviews(getLocalReviews());
  }, []);

  const filtered = reviews.filter((r) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      r.name.toLowerCase().includes(q) ||
      r.content.toLowerCase().includes(q) ||
      r.route.toLowerCase().includes(q)
    );
  });

  const toggleApprove = (id: string) => {
    const next = reviews.map((r) =>
      r.id === id ? { ...r, isApproved: !r.isApproved } : r
    );
    setReviews(next);
    saveLocalReviews(next);
    addToast({ variant: 'success', title: 'Đã cập nhật trạng thái hiển thị đánh giá' });
  };

  const handleDelete = (id: string) => {
    const next = reviews.filter((r) => r.id !== id);
    setReviews(next);
    saveLocalReviews(next);
    addToast({ variant: 'info', title: 'Đã xóa đánh giá' });
  };

  return (
    <AdminTableShell
      title="Quản lý đánh giá"
      subtitle="Phê duyệt và kiểm duyệt đánh giá khách hàng"
      searchQuery={search}
      onSearchChange={setSearch}
      columns={['Người đánh giá', 'Sao', 'Nội dung', 'Trạng thái', 'Loại', 'Ngày']}
      isEmpty={filtered.length === 0}
      emptyMessage="Chưa có đánh giá nào"
    >
      {filtered.map((r) => (
        <tr key={r.id} className="hover:bg-gray-50">
          <td className="px-4 py-3 font-medium text-charcoal-600">{r.name}</td>
          <td className="px-4 py-3">
            <span className="inline-flex items-center gap-1 text-golden-600 font-semibold">
              {r.rating} <Star className="h-3.5 w-3.5 fill-golden-500 text-golden-500" />
            </span>
          </td>
          <td className="px-4 py-3 max-w-xs truncate text-charcoal-500 text-xs">
            {r.content}
          </td>
          <td className="px-4 py-3">
            <Badge variant={r.isApproved ? 'success' : 'warning'} size="sm">
              {r.isApproved ? 'Đã duyệt' : 'Đang ẩn'}
            </Badge>
          </td>
          <td className="px-4 py-3 text-xs text-gray-500">
            {r.isSample ? 'Mẫu' : 'Khách hàng'}
          </td>
          <td className="px-4 py-3 text-xs text-gray-500">{r.date}</td>
          <td className="px-4 py-3 text-right space-x-2">
            <button
              type="button"
              onClick={() => toggleApprove(r.id)}
              className="p-1.5 rounded hover:bg-gray-100 text-emerald-600"
              aria-label="Duyệt hoặc ẩn"
            >
              {r.isApproved ? <EyeOff className="h-4 w-4" /> : <Check className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => handleDelete(r.id)}
              className="p-1.5 rounded hover:bg-red-50 text-red-500"
              aria-label="Xóa"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </td>
        </tr>
      ))}
    </AdminTableShell>
  );
}
