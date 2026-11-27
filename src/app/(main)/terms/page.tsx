import { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';

export const metadata: Metadata = {
  title: 'Điều khoản dịch vụ',
};

export default function TermsPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <PageBanner
        compact
        eyebrow="Quy định"
        title="Điều khoản dịch vụ"
        subtitle="Cập nhật lần cuối: Tháng 12, 2024"
        breadcrumbs={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Điều khoản dịch vụ' },
        ]}
      />
      <section className="py-12 lg:py-16 bg-cream-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-cream-200 shadow-sm text-charcoal-500 space-y-6 text-sm sm:text-base leading-relaxed">
            <h2 className="font-heading text-xl font-bold text-charcoal-600">1. Chấp nhận điều khoản</h2>
            <p>Bằng cách truy cập và sử dụng website Hanoi Mystery Box, bạn đồng ý tuân thủ các điều khoản và điều kiện này.</p>
            <h2 className="font-heading text-xl font-bold text-charcoal-600">2. Sử dụng dịch vụ</h2>
            <p>Bạn cam kết sử dụng dịch vụ cho mục đích hợp pháp, không vi phạm quyền của người khác và không gây hại hay can thiệp trái phép vào hệ thống trò chơi.</p>
            <h2 className="font-heading text-xl font-bold text-charcoal-600">3. Mã kích hoạt và trò chơi</h2>
            <p>Mỗi mã kích hoạt được thiết kế cho số lần sử dụng quy định. Nghiêm cấm chia sẻ, bán lại hoặc sử dụng mã trái quy định.</p>
            <h2 className="font-heading text-xl font-bold text-charcoal-600">4. Quyền sở hữu trí tuệ</h2>
            <p>Toàn bộ nội dung website (logo, hình ảnh, văn bản, thiết kế, câu đố) thuộc quyền sở hữu của Hanoi Mystery Box.</p>
            <h2 className="font-heading text-xl font-bold text-charcoal-600">5. Liên hệ</h2>
            <p>Mọi thắc mắc về điều khoản: <strong>tahutrong300907@gmail.com</strong> · ĐT: <strong>0329 854 509</strong></p>
          </div>
        </div>
      </section>
    </div>
  );
}
