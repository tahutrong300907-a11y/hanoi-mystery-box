import { Metadata } from 'next';
import { Accordion } from '@/components/ui/Accordion';
import { PageBanner } from '@/components/layout/PageBanner';

export const metadata: Metadata = {
  title: 'Chính sách vận chuyển & Đổi trả',
};

const shippingFAQ = [
  { id: 's1', title: 'Thời gian giao hàng?', content: 'Nội thành Hà Nội: 1-2 ngày làm việc. Các tỉnh thành khác: 3-5 ngày làm việc. Thứ 7, CN và ngày lễ có thể chậm hơn.' },
  { id: 's2', title: 'Phí vận chuyển?', content: 'Hà Nội: 25.000đ. Tỉnh thành khác: 35.000đ. Phí thực tế hiển thị khi đặt hàng.' },
  { id: 's3', title: 'Điều kiện đổi/trả hàng?', content: 'Trong 7 ngày kể từ ngày nhận, hộp chưa mở seal, còn nguyên vẹn. Liên hệ hotline trước khi gửi hàng về.' },
  { id: 's4', title: 'Ai chịu phí ship khi đổi/trả?', content: 'Nếu lỗi từ chúng tôi: miễn phí. Nếu khách thay đổi ý định: khách chịu phí ship hai chiều.' },
];

export default function ShippingPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <PageBanner
        compact
        eyebrow="Giao hàng & Bảo hành"
        title="Chính sách vận chuyển & Đổi trả"
        subtitle="Thông tin chi tiết về cước phí, thời gian giao nhận và quy định đổi trả trong 7 ngày"
        breadcrumbs={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Vận chuyển & Đổi trả' },
        ]}
      />
      <section className="py-12 lg:py-16 bg-cream-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="font-heading text-2xl font-bold text-charcoal-600 mb-4">Chính sách vận chuyển</h2>
            <div className="p-6 rounded-2xl bg-white border border-cream-200 space-y-3 text-charcoal-500 text-sm leading-relaxed shadow-sm">
              <p>Chúng tôi giao hàng toàn quốc qua các đơn vị vận chuyển uy tín. Đơn hàng sẽ được đóng gói cẩn thận và giao đến địa chỉ bạn cung cấp.</p>
              <p><strong>Thời gian xử lý:</strong> 1 ngày làm việc sau khi xác nhận thanh toán.</p>
              <p><strong>Nội thành Hà Nội:</strong> 25.000đ – giao trong 1-2 ngày làm việc.</p>
              <p><strong>Các tỉnh thành:</strong> 35.000đ – giao trong 3-5 ngày làm việc.</p>
            </div>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-charcoal-600 mb-4">Chính sách đổi trả</h2>
            <div className="p-6 rounded-2xl bg-white border border-cream-200 space-y-3 text-charcoal-500 text-sm leading-relaxed shadow-sm">
              <p>Chúng tôi chấp nhận đổi/trả trong vòng <strong>7 ngày</strong> kể từ ngày nhận hàng với điều kiện:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Hộp chưa được mở seal</li>
                <li>Hộp còn nguyên vẹn, không bị móp méo</li>
                <li>Có hóa đơn/mã đơn hàng</li>
                <li>Liên hệ chúng tôi trước khi gửi hàng về</li>
              </ul>
              <p className="text-amber-700 bg-amber-50 p-3 rounded-lg border border-amber-200">
                Lưu ý: Hộp đã mở seal hoặc đã sử dụng mã kích hoạt sẽ không được đổi/trả.
              </p>
            </div>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-charcoal-600 mb-4">Câu hỏi thường gặp</h2>
            <Accordion items={shippingFAQ} />
          </div>
        </div>
      </section>
    </div>
  );
}
