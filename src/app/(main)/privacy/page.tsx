import { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';

export const metadata: Metadata = {
  title: 'Chính sách quyền riêng tư',
};

export default function PrivacyPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <PageBanner
        compact
        eyebrow="Chính sách"
        title="Chính sách quyền riêng tư"
        subtitle="Cập nhật lần cuối: Tháng 12, 2024"
        breadcrumbs={[
          { label: 'Trang chủ', href: '/' },
          { label: 'Quyền riêng tư' },
        ]}
      />
      <section className="py-12 lg:py-16 bg-cream-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-cream-200 shadow-sm text-charcoal-500 space-y-6 text-sm sm:text-base leading-relaxed">
            <h2 className="font-heading text-xl font-bold text-charcoal-600">1. Thông tin chúng tôi thu thập</h2>
            <p>Khi bạn sử dụng dịch vụ Hanoi Mystery Box, chúng tôi có thể thu thập các thông tin sau:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Thông tin cá nhân: họ tên, địa chỉ email, số điện thoại, địa chỉ giao hàng</li>
              <li>Thông tin đơn hàng và lịch sử giao dịch</li>
              <li>Thông tin thiết bị và nhật ký truy cập</li>
              <li>Dữ liệu tương tác trong trò chơi (không bao gồm thông tin nhạy cảm)</li>
            </ul>
            <h2 className="font-heading text-xl font-bold text-charcoal-600">2. Mục đích sử dụng thông tin</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Xử lý đơn hàng và giao hàng</li>
              <li>Cung cấp hỗ trợ khách hàng</li>
              <li>Cải thiện sản phẩm và dịch vụ</li>
              <li>Gửi thông báo về đơn hàng và cập nhật dịch vụ</li>
            </ul>
            <h2 className="font-heading text-xl font-bold text-charcoal-600">3. Bảo vệ thông tin</h2>
            <p>Chúng tôi cam kết bảo vệ thông tin cá nhân của bạn bằng các biện pháp kỹ thuật và tổ chức phù hợp. Chúng tôi không bán, trao đổi hoặc chia sẻ thông tin cá nhân với bên thứ ba mà không có sự đồng ý của bạn, ngoại trừ các trường hợp theo quy định pháp luật.</p>
            <h2 className="font-heading text-xl font-bold text-charcoal-600">4. Quyền của người dùng</h2>
            <p>Bạn có quyền truy cập, chỉnh sửa, xóa thông tin cá nhân hoặc rút lại sự đồng ý bất cứ lúc nào. Liên hệ chúng tôi qua email để thực hiện các quyền này.</p>
            <h2 className="font-heading text-xl font-bold text-charcoal-600">5. Liên hệ</h2>
            <p>Mọi thắc mắc về chính sách quyền riêng tư, vui lòng liên hệ: <strong>tahutrong300907@gmail.com</strong> · ĐT: <strong>0329 854 509</strong></p>
          </div>
        </div>
      </section>
    </div>
  );
}
