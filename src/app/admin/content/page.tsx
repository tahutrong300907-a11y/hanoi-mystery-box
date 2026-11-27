'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ExternalLink, Mail } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';
import { formatDateTime } from '@/lib/utils';
import {
  getLocalMessages,
  updateLocalMessageStatus,
  type StoredContactMessage,
} from '@/lib/local-store';

export default function AdminContentPage() {
  const [messages, setMessages] = useState<StoredContactMessage[]>([]);
  const { addToast } = useToast();

  useEffect(() => {
    setMessages(getLocalMessages());
  }, []);

  const markStatus = (id: string, status: StoredContactMessage['status']) => {
    const next = updateLocalMessageStatus(id, status);
    setMessages(next);
    addToast({ variant: 'success', title: 'Đã cập nhật trạng thái tin nhắn' });
  };

  return (
    <div className="p-6 lg:p-8 space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-bold text-charcoal-600">
          Hộp thư liên hệ & Nội dung
        </h1>
        <p className="text-sm text-charcoal-400 mt-1">
          Quản lý tin nhắn từ khách hàng và liên kết nhanh các trang nội dung
        </p>
      </div>

      {/* Contact messages */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-heading font-bold text-charcoal-600 flex items-center gap-2">
            <Mail className="h-5 w-5 text-deep-red-500" />
            Tin nhắn liên hệ ({messages.length})
          </h2>
        </div>
        {messages.length === 0 ? (
          <div className="p-10 text-center text-gray-400 text-sm">
            Chưa có tin nhắn liên hệ nào. Thử gửi tin nhắn từ trang{' '}
            <Link href="/contact" className="text-deep-red-500 hover:underline">
              /contact
            </Link>
            .
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {messages.map((m) => (
              <div key={m.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-charcoal-700">{m.subject}</span>
                    <Badge
                      variant={
                        m.status === 'replied'
                          ? 'success'
                          : m.status === 'read'
                          ? 'info'
                          : 'warning'
                      }
                      size="sm"
                    >
                      {m.status === 'replied'
                        ? 'Đã phản hồi'
                        : m.status === 'read'
                        ? 'Đã đọc'
                        : 'Chưa đọc'}
                    </Badge>
                  </div>
                  <p className="text-xs text-charcoal-400">
                    Từ: <strong>{m.name}</strong> ({m.email})
                    {m.phone ? ` · ${m.phone}` : ''} · {formatDateTime(m.created_at)}
                  </p>
                  <p className="text-sm text-charcoal-600 mt-1">{m.message}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {m.status !== 'replied' && (
                    <button
                      type="button"
                      onClick={() => markStatus(m.id, 'replied')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-medium hover:bg-emerald-100"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Đánh dấu đã phản hồi
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Content shortcuts */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Trang chủ', desc: 'Hero, địa danh & hành trình nổi bật', href: '/' },
          { title: 'Hộp sản phẩm', desc: 'Cập nhật giá & tồn kho tại /admin/products', href: '/admin/products' },
          { title: 'FAQ', desc: 'Trang câu hỏi thường gặp công khai', href: '/faq' },
          { title: 'Chính sách', desc: 'Vận chuyển, bảo mật & điều khoản', href: '/shipping' },
        ].map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="p-5 rounded-xl bg-white border border-gray-200 hover:shadow-md transition-shadow block group"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-charcoal-600 group-hover:text-deep-red-500">
                {item.title}
              </h3>
              <ExternalLink className="h-4 w-4 text-gray-300" />
            </div>
            <p className="mt-1.5 text-charcoal-400 text-xs">{item.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
