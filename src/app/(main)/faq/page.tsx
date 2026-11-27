import { Metadata } from 'next';
import Link from 'next/link';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { PageBanner } from '@/components/layout/PageBanner';

export const metadata: Metadata = {
  title: 'Câu hỏi thường gặp',
  description: 'Giải đáp các thắc mắc phổ biến về sản phẩm, vận chuyển, thanh toán và cách chơi Hanoi Mystery Box.',
};

const FAQ_SECTIONS = [
  {
    title: 'Sản phẩm',
    items: [
      { id: 'p1', title: 'Mystery Box là gì?', content: 'Hanoi Mystery Box là sản phẩm trải nghiệm khám phá văn hóa, lịch sử và địa danh Hà Nội. Mỗi hộp chứa vật phẩm, bản đồ, manh mối và mã kích hoạt dẫn bạn vào hành trình giải mã tại các địa danh thực tế.' },
      { id: 'p2', title: 'Bên trong hộp có những gì?', content: 'Mỗi hộp gồm bản đồ hành trình vẽ tay, phong bì niêm phong chứa manh mối, mã kích hoạt trò chơi trực tuyến và các vật phẩm lưu niệm theo chủ đề hành trình.' },
      { id: 'p3', title: 'Có bao nhiêu loại hộp?', content: 'Hiện tại có 3 phiên bản: Hành trình Phố Cổ (350.000đ), Di sản Ngàn Năm (420.000đ) và Hà Nội Bí Ẩn Collector (490.000đ).' },
      { id: 'p4', title: 'Hộp có phù hợp làm quà tặng không?', content: 'Rất phù hợp! Mystery Box được đóng gói tinh tế, là món quà độc đáo và ý nghĩa cho bạn bè, người thân yêu thích khám phá và trải nghiệm.' },
    ],
  },
  {
    title: 'Đặt hàng & Vận chuyển',
    items: [
      { id: 'o1', title: 'Thời gian giao hàng bao lâu?', content: 'Nội thành Hà Nội: 1-2 ngày làm việc. Các tỉnh thành khác: 3-5 ngày làm việc. Thứ 7, Chủ nhật và ngày lễ có thể lâu hơn.' },
      { id: 'o2', title: 'Phí vận chuyển là bao nhiêu?', content: 'Nội thành Hà Nội: 25.000đ. Các tỉnh thành khác: 35.000đ. Phí chính xác hiển thị rõ tại bước đặt hàng.' },
      { id: 'o3', title: 'Có thể kiểm tra đơn hàng ở đâu?', content: 'Sau khi đặt hàng, bạn sẽ nhận mã đơn hàng. Truy cập trang "Tài khoản > Lịch sử đơn hàng" để theo dõi. Nhân viên cũng sẽ liên hệ xác nhận qua điện thoại.' },
      { id: 'o4', title: 'Có thể hủy đơn hàng không?', content: 'Bạn có thể hủy đơn trong vòng 2 giờ sau khi đặt bằng cách liên hệ hotline. Đơn hàng đã được xử lý hoặc đóng gói sẽ không thể hủy.' },
    ],
  },
  {
    title: 'Trò chơi',
    items: [
      { id: 'g1', title: 'Mã kích hoạt ở đâu?', content: 'Mã kích hoạt được in trên thẻ đặc biệt bên trong hộp. Mã có dạng chữ in hoa và số, ví dụ: HMB-XXXX-YYYY.' },
      { id: 'g2', title: 'Có giới hạn thời gian chơi không?', content: 'Không có giới hạn thời gian. Bạn có thể tạm dừng và tiếp tục bất cứ lúc nào. Tiến độ được lưu tự động.' },
      { id: 'g3', title: 'Nếu trả lời sai thì sao?', content: 'Bạn có thể thử lại. Mỗi câu đố có tối đa 5 lần thử. Sử dụng gợi ý nếu cần (mỗi gợi ý trừ điểm theo cấp độ).' },
      { id: 'g4', title: 'Có thể chơi lại không?', content: 'Mỗi mã kích hoạt chỉ dùng được theo số lần quy định. Để trải nghiệm hành trình mới, bạn cần chọn phiên bản hộp Mystery Box mới.' },
      { id: 'g5', title: 'Có thể chơi nhóm không?', content: 'Có! Nhiều người có thể cùng chơi trên một thiết bị. Trải nghiệm sẽ thú vị hơn khi có 2-5 người cùng thảo luận và giải đố.' },
    ],
  },
  {
    title: 'Thanh toán & Đổi trả',
    items: [
      { id: 't1', title: 'Thanh toán bằng cách nào?', content: 'Hiện hỗ trợ 2 hình thức: Thanh toán khi nhận hàng (COD) và Chuyển khoản ngân hàng.' },
      { id: 't2', title: 'Chính sách đổi trả như thế nào?', content: 'Hỗ trợ đổi/trả trong 7 ngày kể từ ngày nhận hàng nếu hộp chưa mở seal, còn nguyên vẹn và có lý do hợp lệ.' },
      { id: 't3', title: 'Có bảo mật thông tin thanh toán không?', content: 'Chúng tôi không lưu trữ thông tin thẻ ngân hàng. Mọi thông tin cá nhân được bảo vệ theo chính sách quyền riêng tư.' },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="pt-16 lg:pt-20">
      <PageBanner
        eyebrow="Giải đáp thắc mắc"
        title="Câu hỏi thường gặp"
        subtitle="Tất cả thông tin bạn cần biết về sản phẩm Mystery Box, đặt hàng, giao nhận và luật chơi giải mã"
        breadcrumbs={[
          { label: 'Trang chủ', href: '/' },
          { label: 'FAQ' },
        ]}
        backgroundImage="/images/cot-co-ha-noi.jpg"
      />

      <section className="py-14 lg:py-20 bg-cream-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-10">
          {FAQ_SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="font-heading text-xl font-bold text-charcoal-600 mb-4 pb-3 border-b border-cream-200">
                {section.title}
              </h2>
              <Accordion items={section.items} />
            </div>
          ))}

          <div className="mt-12 p-8 rounded-2xl bg-white border border-cream-200 shadow-sm text-center">
            <h3 className="font-heading text-xl font-bold text-charcoal-600">Chưa tìm thấy câu trả lời?</h3>
            <p className="mt-2 text-charcoal-400">Liên hệ trực tiếp với chúng tôi để được hỗ trợ nhanh chóng.</p>
            <div className="mt-5 flex flex-wrap gap-3 justify-center">
              <Link href="/contact"><Button variant="primary">Liên hệ ngay</Button></Link>
              <Link href="/how-to-play"><Button variant="outline">Hướng dẫn chơi</Button></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
