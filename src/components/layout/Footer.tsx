'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Send,
  Facebook,
  Instagram,
  Youtube,
} from 'lucide-react';
import { SITE_CONFIG } from '@/constants';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

const footerLinks = {
  'Khám phá': [
    { label: 'Mystery Box', href: '/box' },
    { label: 'Địa danh Hà Nội', href: '/explore' },
    { label: 'Bản đồ tương tác', href: '/map' },
    { label: 'Chơi giải mã', href: '/play' },
  ],
  'Sản phẩm': [
    { label: 'Hành trình Phố Cổ', href: '/box?edition=mystery-box-pho-co' },
    { label: 'Di sản Ngàn Năm', href: '/box?edition=mystery-box-di-san' },
    { label: 'Hà Nội Bí Ẩn', href: '/box?edition=mystery-box-ha-noi-bi-an' },
    { label: 'Cách chơi', href: '/how-to-play' },
  ],
  'Hỗ trợ': [
    { label: 'Câu hỏi thường gặp', href: '/faq' },
    { label: 'Liên hệ', href: '/contact' },
    { label: 'Đánh giá khách hàng', href: '/reviews' },
    { label: 'Vận chuyển', href: '/shipping' },
  ],
  'Chính sách': [
    { label: 'Điều khoản sử dụng', href: '/terms' },
    { label: 'Chính sách bảo mật', href: '/privacy' },
    { label: 'Chính sách đổi trả', href: '/shipping' },
    { label: 'Thanh toán COD & CK', href: '/faq' },
  ],
};

const socialLinks = [
  { label: 'Facebook', href: SITE_CONFIG.social.facebook, icon: Facebook },
  { label: 'Instagram', href: SITE_CONFIG.social.instagram, icon: Instagram },
  { label: 'YouTube', href: SITE_CONFIG.social.youtube, icon: Youtube },
  { label: 'TikTok', href: SITE_CONFIG.social.tiktok, icon: Send },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { addToast } = useToast();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    addToast({
      variant: 'success',
      title: 'Đăng ký nhận tin thành công!',
      description: `Chúng tôi sẽ gửi thông tin mới nhất về hành trình Hà Nội tới ${email}.`,
    });
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal-600 text-cream-200" role="contentinfo">
      <div className="border-b border-charcoal-500">
        <div className="mx-auto max-w-7xl container-padding py-10 md:py-14">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-md">
              <h3 className="font-heading text-xl md:text-2xl font-bold text-white">
                Nhận thông tin khám phá mới nhất
              </h3>
              <p className="mt-2 text-sm text-charcoal-200">
                Đăng ký để nhận tin về những hộp bí ẩn mới, sự kiện đặc biệt và
                ưu đãi dành riêng cho bạn.
              </p>
            </div>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex w-full max-w-md gap-3"
            >
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-300" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email của bạn"
                  required
                  aria-label="Địa chỉ email đăng ký nhận tin"
                  className="w-full rounded-lg border border-charcoal-400 bg-charcoal-500 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-charcoal-300 focus:border-golden-500 focus:ring-1 focus:ring-golden-500 focus:outline-none transition-colors"
                />
              </div>
              <Button type="submit" variant="golden" size="md" disabled={subscribed}>
                {subscribed ? 'Đã đăng ký!' : 'Đăng ký'}
              </Button>
            </form>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl container-padding py-12 md:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6 lg:gap-12">
          <div className="col-span-2 md:col-span-3 lg:col-span-2 lg:pr-8">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-deep-red-500 text-white font-heading text-sm font-bold">
                HM
              </div>
              <div>
                <span className="block font-heading text-base font-bold text-white leading-tight">
                  HANOI
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-golden-300 leading-tight">
                  Mystery Box
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-200 max-w-xs">
              Khám phá Hà Nội qua những hộp bí ẩn độc đáo. Mỗi hộp là một hành
              trình văn hóa, lịch sử đầy bất ngờ đang chờ bạn mở khóa.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal-500 text-cream-200 hover:bg-deep-red-500 hover:text-white transition-colors"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold text-white mb-4">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-charcoal-200 hover:text-golden-300 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-charcoal-500 pt-8 text-sm text-charcoal-200">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-2 hover:text-golden-300 transition-colors"
          >
            <Mail className="h-4 w-4" />
            {SITE_CONFIG.email}
          </a>
          <a
            href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center gap-2 hover:text-golden-300 transition-colors"
          >
            <Phone className="h-4 w-4" />
            {SITE_CONFIG.phone}
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {SITE_CONFIG.address}
          </span>
        </div>
      </div>

      <div className="border-t border-charcoal-500">
        <div className="mx-auto max-w-7xl container-padding py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-charcoal-300 text-center sm:text-left">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. Tất cả quyền
            được bảo lưu.
          </p>

          <div className="flex items-center gap-3 text-charcoal-300">
            <span className="text-[10px] uppercase tracking-wider">
              Hỗ trợ thanh toán
            </span>
            <div className="flex items-center gap-1.5">
              {['COD', 'CHUYỂN KHOẢN', 'MÃ KÍCH HOẠT'].map((m) => (
                <span
                  key={m}
                  className="inline-flex h-6 items-center rounded bg-charcoal-500 px-2 text-[9px] font-bold text-charcoal-200"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Về đầu trang"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal-500 text-cream-200 hover:bg-deep-red-500 hover:text-white transition-colors"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
