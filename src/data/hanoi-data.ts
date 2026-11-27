import type { Location, Product, Route } from '@/types';
import { assetUrl } from '@/lib/utils';

export interface LandmarkRecord extends Location {
  categoryName: string;
  categorySlug: string;
  shortDesc: string;
  openingHours: string;
  admissionFee: string;
  transportInfo: string;
  visitorTips: string;
  highlights: string[];
  color: string;
  relatedSlugs: string[];
}

export interface ProductEdition extends Product {
  routeSlug: string;
  badgeText: string;
  highlights: string[];
  contents: { name: string; description: string; icon: string }[];
}

export interface RouteRecord extends Route {
  locationCount: number;
  locationSlugs: string[];
  color: string;
  activationCodeHint: string;
}

export interface DemoPuzzleData {
  id: string;
  routeSlug: string;
  orderIndex: number;
  title: string;
  locationName: string;
  locationSlug: string;
  question: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  acceptedAnswers: string[];
  hints: {
    level: number;
    text: string;
    pointsDeducted: number;
  }[];
}

export interface DemoActivationCodeRecord {
  id: string;
  code: string;
  routeSlug: string;
  routeName: string;
  maxUses: number;
  currentUses: number;
  isActive: boolean;
  expiresAt: string | null;
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  title?: string;
  content: string;
  date: string;
  route: string;
  isSample: boolean;
  isApproved: boolean;
  helpfulCount: number;
}

const RAW_LANDMARKS: LandmarkRecord[] = [
  {
    id: 'loc-hoan-kiem-000000000000001',
    name: 'Hồ Hoàn Kiếm',
    slug: 'ho-hoan-kiem',
    category_id: 'cat-hist-0001-0000-000000000001',
    categoryName: 'Di tích lịch sử và văn hóa',
    categorySlug: 'di-tich-lich-su',
    address: 'Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội',
    district: 'Hoàn Kiếm',
    shortDesc: 'Trái tim của Hà Nội – nơi lưu giữ huyền thoại thanh kiếm thần và Rùa Vàng.',
    description:
      'Hồ Hoàn Kiếm (hay Hồ Gươm) là hồ nước ngọt tự nhiên rộng khoảng 12 ha nằm giữa trung tâm quận Hoàn Kiếm, Hà Nội. Giữa hồ là Tháp Rùa cổ kính, phía bắc là đền Ngọc Sơn nối với bờ bằng cầu Thê Húc sơn son đỏ rực rỡ.',
    history:
      'Theo truyền thuyết, sau khi vua Lê Lợi đánh đuổi quân Minh và lên ngôi (1428), khi đang du thuyền trên hồ Lục Thủy thì Rùa Vàng nổi lên đòi lại thanh kiếm thần Thuận Thiên. Từ đó hồ mang tên Hồ Hoàn Kiếm (Hồ Trả Gươm), trở thành biểu tượng văn hóa và tâm linh của thủ đô ngàn năm.',
    cover_image: '/images/ho-hoan-kiem.jpg',
    gallery: ['/images/ho-hoan-kiem.jpg', '/images/hero-hanoi.jpg', '/images/o-quan-chuong.jpg'],
    latitude: 21.0285,
    longitude: 105.8542,
    visit_info: 'Khu vực quanh hồ mở cửa cả ngày. Đền Ngọc Sơn: 8:00 – 17:30 hàng ngày.',
    openingHours: 'Quanh hồ: 24/7 · Đền Ngọc Sơn: 8:00 – 17:30',
    admissionFee: 'Quanh hồ: Miễn phí · Đền Ngọc Sơn: 30.000đ',
    transportInfo: 'Xe buýt 09A, 14, 31, 36 dừng tại Bờ Hồ; đi bộ thuận tiện từ Phố Cổ.',
    visitorTips: 'Không gian đi bộ cuối tuần từ tối Thứ 6 đến hết Chủ nhật rất nhộn nhịp và phù hợp giải đố.',
    highlights: ['Tháp Rùa cổ kính giữa hồ', 'Cầu Thê Húc & Đền Ngọc Sơn', 'Không gian đi bộ Hồ Gươm'],
    is_verified: true,
    is_featured: true,
    popularity: 99,
    color: 'from-emerald-700 to-teal-900',
    relatedSlugs: ['o-quan-chuong', 'cau-long-bien', 'bao-tang-lich-su-quoc-gia'],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'loc-van-mieu-00000000000000002',
    name: 'Văn Miếu – Quốc Tử Giám',
    slug: 'van-mieu-quoc-tu-giam',
    category_id: 'cat-hist-0001-0000-000000000001',
    categoryName: 'Di tích lịch sử và văn hóa',
    categorySlug: 'di-tich-lich-su',
    address: '58 Quốc Tử Giám, Đống Đa, Hà Nội',
    district: 'Đống Đa',
    shortDesc: 'Trường đại học đầu tiên của Việt Nam, biểu tượng của tinh hoa giáo dục ngàn năm.',
    description:
      'Quần thể di tích lịch sử–văn hóa nổi bật tại quận Đống Đa, gồm 5 lớp không gian kiến trúc truyền thống: Văn Miếu Môn, Đại Trung Môn, Khuê Văn Các, 82 bia Tiến sĩ đặt trên lưng rùa đá và khu Nhà Thái Học.',
    history:
      'Văn Miếu được xây dựng năm 1070 dưới triều vua Lý Thánh Tông để thờ Khổng Tử và các bậc hiền triết. Năm 1076, vua Lý Nhân Tông cho lập Quốc Tử Giám – trường đại học đầu tiên của Việt Nam. Hệ thống 82 bia Tiến sĩ (1442–1779) đã được UNESCO công nhận là Di sản Tư liệu Thế giới.',
    cover_image: '/images/van-mieu.jpg',
    gallery: ['/images/van-mieu.jpg', '/images/cot-co-ha-noi.jpg', '/images/hoang-thanh-thang-long.jpg'],
    latitude: 21.0275,
    longitude: 105.8356,
    visit_info: 'Mùa hè: 7:30 – 17:30 · Mùa đông: 8:00 – 17:00 hàng ngày.',
    openingHours: '8:00 – 17:00 (Mùa hè từ 7:30)',
    admissionFee: '70.000đ (người lớn) · 35.000đ (học sinh, sinh viên)',
    transportInfo: 'Xe buýt 02, 23, 38, 41 dừng ngay trước cổng Văn Miếu; có bãi gửi xe máy đối diện cổng.',
    visitorTips: 'Trang phục lịch sự khi vào khu điện thờ; có dịch vụ tour đêm "Tinh hoa đạo học".',
    highlights: ['Khuê Văn Các biểu tượng Hà Nội', '82 Bia Tiến sĩ Di sản UNESCO', 'Nhà Thái Học & Vườn Giám'],
    is_verified: true,
    is_featured: true,
    popularity: 96,
    color: 'from-amber-700 to-red-900',
    relatedSlugs: ['cot-co-ha-noi', 'hoang-thanh-thang-long', 'ho-hoan-kiem'],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'loc-hoang-thanh-000000000000007',
    name: 'Hoàng thành Thăng Long',
    slug: 'hoang-thanh-thang-long',
    category_id: 'cat-heri-0001-0000-000000000003',
    categoryName: 'Di sản văn hóa',
    categorySlug: 'di-san-van-hoa',
    address: '19C Hoàng Diệu, Ba Đình, Hà Nội',
    district: 'Ba Đình',
    shortDesc: 'Di sản Văn hóa Thế giới UNESCO – trung tâm quyền lực hơn 13 thế kỷ của Thăng Long – Hà Nội.',
    description:
      'Khu di tích trung tâm Hoàng thành Thăng Long lưu giữ lớp trầm tích văn hóa liên tục từ thời tiền Thăng Long (thế kỷ VII) xuyên suốt các triều đại Lý, Trần, Lê, Mạc và Nguyễn, nổi bật với Đoan Môn, Điện Kính Thiên, Hậu Lâu và khu khảo cổ 18 Hoàng Diệu.',
    history:
      'Năm 1010, vua Lý Thái Tổ dời đô về Thăng Long và cho xây dựng Hoàng thành. Năm 2010, nhân dịp Đại lễ 1000 năm Thăng Long – Hà Nội, Khu trung tâm Hoàng thành Thăng Long được UNESCO vinh danh là Di sản Văn hóa Thế giới.',
    cover_image: '/images/hoang-thanh-thang-long.jpg',
    gallery: ['/images/hoang-thanh-thang-long.jpg', '/images/cot-co-ha-noi.jpg', '/images/van-mieu.jpg'],
    latitude: 21.0352,
    longitude: 105.8404,
    visit_info: 'Thứ 3 – Chủ nhật: 8:00 – 17:00 (đóng cửa Thứ 2).',
    openingHours: 'Thứ 3 – Chủ nhật: 8:00 – 17:00',
    admissionFee: '70.000đ (người lớn) · 35.000đ (học sinh, sinh viên)',
    transportInfo: 'Xe buýt 09A, 18, 22A, 45 đi qua đường Hoàng Diệu / Điện Biên Phủ.',
    visitorTips: 'Nên dành ít nhất 90 phút để tham quan Đoan Môn, Hầm D67 và khu khai quật khảo cổ học.',
    highlights: ['Cổng Đoan Môn uy nghi', 'Khu khảo cổ học 18 Hoàng Diệu', 'Di tích Hầm chỉ huy D67'],
    is_verified: true,
    is_featured: true,
    popularity: 95,
    color: 'from-amber-600 to-yellow-800',
    relatedSlugs: ['cot-co-ha-noi', 'van-mieu-quoc-tu-giam'],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'loc-cot-co-000000000000000003',
    name: 'Cột cờ Hà Nội',
    slug: 'cot-co-ha-noi',
    category_id: 'cat-hist-0001-0000-000000000001',
    categoryName: 'Di tích lịch sử và văn hóa',
    categorySlug: 'di-tich-lich-su',
    address: '28A Điện Biên Phủ, Ba Đình, Hà Nội',
    district: 'Ba Đình',
    shortDesc: 'Biểu tượng kiêu hãnh của Thăng Long – Hà Nội, chứng nhân lịch sử dân tộc.',
    description:
      'Cột cờ Hà Nội (Kỳ Đài Hà Nội) cao 33,4 m gồm ba tầng đế hình chóp cụt vuông và một thân cột hình bát giác bằng gạch nung với 36 lỗ thông gió hình hoa thị, nằm trong quần thể Hoàng thành Thăng Long.',
    history:
      'Được xây dựng từ năm 1805 đến 1812 dưới triều vua Gia Long nhà Nguyễn trên nền đất cũ của Tam Môn thành Thăng Long. Ngày 10/10/1954, lá cờ đỏ sao vàng tung bay trên đỉnh Cột cờ đánh dấu sự kiện Giải phóng Thủ đô.',
    cover_image: '/images/cot-co-ha-noi.jpg',
    gallery: ['/images/cot-co-ha-noi.jpg', '/images/hoang-thanh-thang-long.jpg', '/images/van-mieu.jpg'],
    latitude: 21.0292,
    longitude: 105.8396,
    visit_info: 'Thứ 3 – Chủ nhật: 8:00 – 17:00 (nghỉ Thứ 2).',
    openingHours: 'Thứ 3 – Chủ nhật: 8:00 – 17:00',
    admissionFee: '40.000đ (người lớn) · 20.000đ (sinh viên)',
    transportInfo: 'Nằm ngay trục đường Điện Biên Phủ – Hoàng Diệu, dễ kết nối từ Lăng Bác & Hoàng thành.',
    visitorTips: 'Góc chụp đẹp nhất là từ sân gạch phía trước hướng lên tầng đế 3 bậc và đỉnh kỳ đài.',
    highlights: ['Kiến trúc gạch nung thời Nguyễn', '36 ô cửa hoa thị độc đáo', 'Dấu mốc lịch sử 10/10/1954'],
    is_verified: true,
    is_featured: true,
    popularity: 89,
    color: 'from-red-700 to-rose-900',
    relatedSlugs: ['hoang-thanh-thang-long', 'van-mieu-quoc-tu-giam'],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'loc-cau-long-bien-000000000004',
    name: 'Cầu Long Biên',
    slug: 'cau-long-bien',
    category_id: 'cat-arch-0001-0000-000000000002',
    categoryName: 'Kiến trúc và nghệ thuật',
    categorySlug: 'kien-truc-nghe-thuat',
    address: 'Phố Hàng Đậu, Hoàn Kiếm – Long Biên, Hà Nội',
    district: 'Hoàn Kiếm',
    shortDesc: 'Nhân chứng lịch sử bắc qua sông Hồng – cây cầu thép trăm tuổi mang hồn Hà Nội.',
    description:
      'Cây cầu thép lịch sử dài 1.862 m với 19 nhịp dầm thép bắc qua sông Hồng, nối quận Hoàn Kiếm và quận Long Biên. Cầu hiện dành cho tàu hỏa, xe máy, xe đạp và người đi bộ ngắm hoàng hôn sông Hồng.',
    history:
      'Khởi công năm 1898 và khánh thành năm 1902 do hãng Daydé & Pillé (Pháp) thiết kế và thi công, ban đầu mang tên cầu Paul Doumer. Trải qua hơn một thế kỷ và nhiều năm tháng chiến tranh khốc liệt, cầu Long Biên vẫn đứng vững như biểu tượng kiên cường của Hà Nội.',
    cover_image: '/images/cau-long-bien.jpg',
    gallery: ['/images/cau-long-bien.jpg', '/images/o-quan-chuong.jpg', '/images/ho-tay.jpg'],
    latitude: 21.0425,
    longitude: 105.8528,
    visit_info: 'Tự do tham quan 24/7 (đi bộ ở làn hành lang hai bên cầu).',
    openingHours: 'Mở cửa tự do 24/7',
    admissionFee: 'Miễn phí',
    transportInfo: 'Lên cầu từ đường Trần Nhật Duật hoặc ga Long Biên; đi bộ 5 phút từ Ô Quan Chưởng.',
    visitorTips: 'Thời điểm lý tưởng nhất là 16:30–18:00 ngắm hoàng hôn sông Hồng từ giữa cầu.',
    highlights: ['19 nhịp dầm thép hơn 120 tuổi', 'Ngắm bình minh & hoàng hôn sông Hồng', 'Đường sắt xuyên cầu lịch sử'],
    is_verified: true,
    is_featured: false,
    popularity: 93,
    color: 'from-slate-600 to-zinc-800',
    relatedSlugs: ['o-quan-chuong', 'ho-hoan-kiem'],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'loc-o-quan-chuong-00000000005',
    name: 'Ô Quan Chưởng',
    slug: 'o-quan-chuong',
    category_id: 'cat-hist-0001-0000-000000000001',
    categoryName: 'Di tích lịch sử và văn hóa',
    categorySlug: 'di-tich-lich-su',
    address: 'Phố Ô Quan Chưởng, Hoàn Kiếm, Hà Nội',
    district: 'Hoàn Kiếm',
    shortDesc: 'Cửa ô duy nhất còn sót lại của Hà Nội xưa – cánh cổng ngàn tuổi vào lòng Phố Cổ.',
    description:
      'Ô Quan Chưởng (tên chữ là Đông Hà Môn) là cửa ô duy nhất còn nguyên vẹn trong số 21 cửa ô của kinh thành Thăng Long xưa. Công trình gồm cổng vòm lớn ở giữa, hai cửa nách hai bên và vọng lâu mái ngói cổ bên trên.',
    history:
      'Xây dựng năm 1749 dưới triều Lê Cảnh Hưng và được trùng tu năm 1817. Tên gọi Ô Quan Chưởng nhằm tưởng nhớ vị quan Chưởng Cơ nhà Nguyễn đã anh dũng chỉ huy binh sĩ chiến đấu giữ thành khi quân Pháp đánh chiếm Hà Nội năm 1873.',
    cover_image: '/images/o-quan-chuong.jpg',
    gallery: ['/images/o-quan-chuong.jpg', '/images/cau-long-bien.jpg', '/images/pho-co-am-thuc.jpg'],
    latitude: 21.0366,
    longitude: 105.8536,
    visit_info: 'Mở cửa tự do cả ngày ngay đầu phố Hàng Chiếu – Đào Duy Từ.',
    openingHours: 'Tự do tham quan 24/7',
    admissionFee: 'Miễn phí',
    transportInfo: 'Đi bộ dọc Hàng Chiếu – Hàng Đường từ chợ Đồng Xuân hoặc bến xe buýt Long Biên.',
    visitorTips: 'Hãy quan sát tấm bia đá niên hiệu Tự Đức gắn trên tường cửa ô ghi lệnh bảo vệ dân buôn.',
    highlights: ['Vọng lâu hai tầng mái ngói cổ', 'Cửa ô cuối cùng của 21 cửa ô xưa', 'Cổng nối liền Phố Cổ & sông Hồng'],
    is_verified: true,
    is_featured: false,
    popularity: 86,
    color: 'from-orange-700 to-amber-900',
    relatedSlugs: ['cau-long-bien', 'pho-co-ta-hien-am-thuc'],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'loc-ho-tay-0000000000000000006',
    name: 'Hồ Tây',
    slug: 'ho-tay',
    category_id: 'cat-natu-0001-0000-000000000005',
    categoryName: 'Thiên nhiên và sinh thái',
    categorySlug: 'thien-nhien',
    address: 'Đường Thanh Niên / Đường Tây Hồ, Tây Hồ, Hà Nội',
    district: 'Tây Hồ',
    shortDesc: 'Hồ nước ngọt lớn nhất Hà Nội – không gian thơ mộng và quần thể chùa cổ ven hồ.',
    description:
      'Hồ Tây là hồ nước ngọt tự nhiên lớn nhất nội thành Hà Nội với diện tích hơn 500 ha và chu vi khoảng 17 km. Xung quanh hồ quy tụ nhiều di tích linh thiêng như chùa Trấn Quốc, phủ Tây Hồ, đền Quán Thánh.',
    history:
      'Hình thành từ một khúc sông Hồng đổi dòng trong lịch sử, Hồ Tây từng được gọi là Dâm Đàm (hồ sương mù) hay Lãng Bạc. Ven hồ có chùa Trấn Quốc khởi dựng từ thế kỷ thứ VI dưới thời Lý Nam Đế – ngôi chùa cổ nhất kinh thành Thăng Long.',
    cover_image: '/images/ho-tay.jpg',
    gallery: ['/images/ho-tay.jpg', '/images/hero-hanoi.jpg', '/images/cau-long-bien.jpg'],
    latitude: 21.0583,
    longitude: 105.8232,
    visit_info: 'Khu vực ven hồ mở cửa 24/7. Chùa Trấn Quốc: 7:30 – 17:30.',
    openingHours: 'Ven hồ: 24/7 · Chùa Trấn Quốc: 7:30 – 17:30',
    admissionFee: 'Miễn phí',
    transportInfo: 'Xe buýt 33, 50, E09 đi đường Thanh Niên; rất thích hợp thuê xe đạp dạo quanh hồ.',
    visitorTips: 'Đừng bỏ lỡ bánh tôm Hồ Tây, kem Hồ Tây và ngắm hoàng hôn từ đường Thanh Niên.',
    highlights: ['Chùa Trấn Quốc 1.500 năm tuổi', 'Đường Thanh Niên thơ mộng', 'Cung đường đạp xe 17km ven hồ'],
    is_verified: true,
    is_featured: true,
    popularity: 94,
    color: 'from-blue-700 to-cyan-900',
    relatedSlugs: ['ho-hoan-kiem', 'cot-co-ha-noi'],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'loc-bat-trang-0000000000000008',
    name: 'Làng gốm Bát Tràng',
    slug: 'lang-gom-bat-trang',
    category_id: 'cat-craf-0001-0000-000000000004',
    categoryName: 'Làng nghề truyền thống',
    categorySlug: 'lang-nghe',
    address: 'Xã Bát Tràng, Gia Lâm, Hà Nội',
    district: 'Gia Lâm',
    shortDesc: 'Làng nghề gốm sứ hơn 700 năm bên bờ sông Hồng – nơi giữ lửa tinh hoa đất và men.',
    description:
      'Làng cổ Bát Tràng nổi tiếng với những con ngõ gạch cổ quanh co, các lò bầu truyền thống, Trung tâm Tinh hoa Làng nghề Việt mang kiến trúc bàn xoay gốm độc đáo cùng hàng trăm xưởng gốm nơi du khách có thể tự tay nặn gốm.',
    history:
      'Hình thành từ thời Lý – Trần khi các dòng họ nghệ nhân gốm từ Bồ Bát (Ninh Bình) theo vua Lý Công Uẩn dời đô ra Thăng Long và định cư bên bãi đất phù sa sông Hồng. Gốm Bát Tràng từng theo thương thuyền xuất khẩu khắp Đông Á.',
    cover_image: '/images/lang-gom-bat-trang.jpg',
    gallery: ['/images/lang-gom-bat-trang.jpg', '/images/cau-long-bien.jpg', '/images/ho-hoan-kiem.jpg'],
    latitude: 20.9765,
    longitude: 105.9136,
    visit_info: 'Mở cửa hàng ngày: 8:00 – 18:00 (nhộn nhịp nhất vào cuối tuần).',
    openingHours: 'Hàng ngày: 8:00 – 18:00',
    admissionFee: 'Làng cổ: Miễn phí · Bảo tàng Gốm: ~60.000đ',
    transportInfo: 'Xe buýt 47A xuất phát từ bến xe Long Biên đi thẳng tới cổng làng Bát Tràng (~35 phút).',
    visitorTips: 'Thử trải nghiệm tự xoay bàn gốm tại các xưởng gia đình trong làng cổ Giang Cao – Bát Tràng.',
    highlights: ['Bảo tàng Tinh hoa Làng nghề Việt', 'Trải nghiệm tự nặn gốm thủ công', 'Ngõ nhỏ tường than & chợ gốm'],
    is_verified: true,
    is_featured: false,
    popularity: 88,
    color: 'from-amber-800 to-stone-900',
    relatedSlugs: ['cau-long-bien', 'bao-tang-lich-su-quoc-gia'],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'loc-bao-tang-ls-000000000000009',
    name: 'Bảo tàng Lịch sử Quốc gia',
    slug: 'bao-tang-lich-su-quoc-gia',
    category_id: 'cat-muse-0001-0000-000000000006',
    categoryName: 'Bảo tàng và triển lãm',
    categorySlug: 'bao-tang',
    address: '1 Tràng Tiền, Hoàn Kiếm, Hà Nội',
    district: 'Hoàn Kiếm',
    shortDesc: 'Kiệt tác kiến trúc Đông Dương lưu giữ hàng trăm nghìn cổ vật từ thời tiền sử đến cận đại.',
    description:
      'Tọa lạc ngay sau Nhà hát Lớn Hà Nội, công trình có mái ngói bát giác xếp tầng theo phong cách kiến trúc Đông Dương độc đáo, trưng bày trống đồng Đông Sơn, bảo vật quốc gia và các chuyên đề lịch sử Việt Nam.',
    history:
      'Tiền thân là Bảo tàng Louis Finot của Viện Viễn Đông Bác Cổ, khởi công năm 1926 và khánh thành năm 1932 do kiến trúc sư Ernest Hébrard thiết kế, kết hợp hài hòa nghệ thuật kiến trúc phương Tây và truyền thống Á Đông.',
    cover_image: '/images/bao-tang-lich-su.jpg',
    gallery: ['/images/bao-tang-lich-su.jpg', '/images/van-mieu.jpg', '/images/hoang-thanh-thang-long.jpg'],
    latitude: 21.0247,
    longitude: 105.8597,
    visit_info: 'Thứ 3 – Chủ nhật: 8:00 – 12:00 & 13:30 – 17:00.',
    openingHours: '8:00 – 12:00 & 13:30 – 17:00 (nghỉ Thứ 2 đầu tháng)',
    admissionFee: '40.000đ (người lớn) · 10.000–20.000đ (học sinh, sinh viên)',
    transportInfo: 'Cách Hồ Hoàn Kiếm 500m; đi bộ qua phố Tràng Tiền hoặc xe buýt 02, 34, 49.',
    visitorTips: 'Đừng bỏ lỡ phòng trưng bày văn hóa Đông Sơn với các trống đồng Ngọc Lũ, Hoàng Hạ tinh xảo.',
    highlights: ['Kiến trúc Đông Dương biểu tượng', 'Bộ sưu tập Trống đồng Đông Sơn', 'Hơn 200.000 hiện vật lịch sử'],
    is_verified: true,
    is_featured: false,
    popularity: 84,
    color: 'from-indigo-700 to-slate-900',
    relatedSlugs: ['ho-hoan-kiem', 'hoang-thanh-thang-long'],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'loc-pho-co-am-thuc-000000000010',
    name: 'Phố Cổ & Không gian Ẩm thực Tạ Hiện',
    slug: 'pho-co-ta-hien-am-thuc',
    category_id: 'cat-food-0001-0000-000000000007',
    categoryName: 'Ẩm thực và đời sống',
    categorySlug: 'am-thuc',
    address: 'Tạ Hiện – Hàng Buồm – Lương Ngọc Quyến, Hoàn Kiếm, Hà Nội',
    district: 'Hoàn Kiếm',
    shortDesc: 'Nhịp sống đêm sôi động giữa 36 phố phường cùng tinh hoa ẩm thực đường phố Hà Thành.',
    description:
      'Khu vực giao thoa giữa dãy nhà cổ mái ngói rêu phong và không gian ẩm thực về đêm đặc trưng nhất Hà Nội: từ phở bò, bún chả, chả cá Lã Vọng, cà phê trứng đến trà chanh góc phố.',
    history:
      'Phố Tạ Hiện và vùng Hàng Buồm từ đầu thế kỷ XX đã là khu phố thương mại – giao lưu văn hóa sầm uất. Ngày nay đây là một trong những điểm dừng chân ẩm thực và văn hóa cộng đồng nổi tiếng bậc nhất của thủ đô.',
    cover_image: '/images/pho-co-am-thuc.jpg',
    gallery: ['/images/pho-co-am-thuc.jpg', '/images/o-quan-chuong.jpg', '/images/ho-hoan-kiem.jpg'],
    latitude: 21.035,
    longitude: 105.8522,
    visit_info: 'Sầm uất nhất từ 18:00 – 23:30 hàng ngày (phố đi bộ cuối tuần).',
    openingHours: 'Cả ngày · Phố ẩm thực đêm: 18:00 – 23:30',
    admissionFee: 'Tự do tham quan',
    transportInfo: 'Nằm trong khu Phố Cổ Hoàn Kiếm, cách Bờ Hồ và Ô Quan Chưởng khoảng 300m.',
    visitorTips: 'Thử kết hợp dạo bộ từ Ô Quan Chưởng qua Hàng Buồm – Tạ Hiện – Đền Bạch Mã để cảm nhận trọn vẹn Phố Cổ.',
    highlights: ['Tinh hoa ẩm thực 36 phố phường', 'Cà phê trứng & phở cổ truyền', 'Không gian phố cổ về đêm'],
    is_verified: true,
    is_featured: true,
    popularity: 93,
    color: 'from-orange-600 to-deep-red-800',
    relatedSlugs: ['o-quan-chuong', 'ho-hoan-kiem'],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
];

export const INITIAL_LANDMARKS: LandmarkRecord[] = RAW_LANDMARKS.map((loc) => ({
  ...loc,
  cover_image: loc.cover_image ? assetUrl(loc.cover_image) : loc.cover_image,
  gallery: loc.gallery.map((img) => assetUrl(img)),
}));

const RAW_ROUTES: RouteRecord[] = [
  {
    id: 'route-pho-co-001',
    name: 'Hành trình Phố Cổ',
    slug: 'hanh-trinh-pho-co',
    description:
      'Khám phá những bí mật ẩn giấu quanh Hồ Hoàn Kiếm, Ô Quan Chưởng và Cầu Long Biên trong lòng 36 phố phường Hà Nội.',
    cover_image: '/images/ho-hoan-kiem.jpg',
    difficulty: 'easy',
    estimated_time: '2-3 giờ',
    is_featured: true,
    locationCount: 4,
    locationSlugs: ['ho-hoan-kiem', 'o-quan-chuong', 'cau-long-bien', 'pho-co-ta-hien-am-thuc'],
    color: 'from-emerald-700 to-teal-900',
    activationCodeHint: 'HMB-PHOCO-2025',
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'route-demo-0000-0000-000000000001',
    name: 'Di sản Ngàn Năm',
    slug: 'di-san-ngan-nam',
    description:
      'Hành trình xuyên suốt lịch sử ngàn năm văn hiến từ Hồ Gươm, Văn Miếu – Quốc Tử Giám đến Hoàng thành & Cột cờ Hà Nội.',
    cover_image: '/images/van-mieu.jpg',
    difficulty: 'medium',
    estimated_time: '3-4 giờ',
    is_featured: true,
    locationCount: 4,
    locationSlugs: ['ho-hoan-kiem', 'van-mieu-quoc-tu-giam', 'hoang-thanh-thang-long', 'cot-co-ha-noi'],
    color: 'from-amber-700 to-red-900',
    activationCodeHint: 'HMB-DEMO-2024',
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'route-bi-an-003',
    name: 'Hà Nội Bí Ẩn',
    slug: 'ha-noi-bi-an',
    description:
      'Giải mã những câu chuyện ly kỳ, mật thư lịch sử và huyền tích từ Cột cờ Hà Nội, Bảo tàng Lịch sử đến Hồ Tây & Làng gốm.',
    cover_image: '/images/ho-tay.jpg',
    difficulty: 'hard',
    estimated_time: '4-5 giờ',
    is_featured: true,
    locationCount: 4,
    locationSlugs: ['cot-co-ha-noi', 'o-quan-chuong', 'bao-tang-lich-su-quoc-gia', 'ho-tay'],
    color: 'from-deep-red-600 to-charcoal-800',
    activationCodeHint: 'HMB-BIAN-2025',
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
];

export const INITIAL_ROUTES: RouteRecord[] = RAW_ROUTES.map((r) => ({
  ...r,
  cover_image: r.cover_image ? assetUrl(r.cover_image) : r.cover_image,
}));

const RAW_PRODUCTS: ProductEdition[] = [
  {
    id: 'prod-mystery-box-phoco',
    name: 'Hanoi Mystery Box – Hành trình Phố Cổ',
    slug: 'mystery-box-pho-co',
    routeSlug: 'hanh-trinh-pho-co',
    badgeText: 'Phổ biến nhất',
    short_description: 'Khám phá 36 phố phường, Hồ Gươm, Ô Quan Chưởng và Cầu Long Biên.',
    description:
      'Phiên bản tiêu chuẩn dành cho người mới bắt đầu hoặc nhóm bạn cuối tuần. Hộp gỗ sơn mài đỏ son kèm bản đồ vẽ tay Phố Cổ, 3 phong bì mật thư niêm phong sáp, la bàn đồng và mã kích hoạt trò chơi giải mã.',
    price: 350000,
    compare_price: 420000,
    cover_image: '/images/mystery-box.jpg',
    is_active: true,
    stock_quantity: 48,
    items_description: 'Bản đồ Phố Cổ, 3 phong bì mật thư, la bàn cổ, thẻ mã kích hoạt, huy hiệu Tháp Rùa.',
    highlights: ['3 thử thách giải mã', 'Thời lượng 2–3 giờ', 'Phù hợp nhóm 2–4 người'],
    contents: [
      { name: 'Bản đồ Hà Nội cổ vẽ tay', description: 'In trên giấy mỹ thuật dày kèm ký hiệu mật mã ẩn', icon: 'map' },
      { name: '3 Phong bì mật thư niêm phong', description: 'Chứa manh mối vật lý mở từng chặng hành trình', icon: 'mail' },
      { name: 'Thẻ mã kích hoạt QR', description: 'Mở khóa phiên chơi trực tuyến & lưu điểm bảng xếp hạng', icon: 'qr-code' },
      { name: 'La bàn đồng & huy hiệu lưu niệm', description: 'Vật phẩm thủ công kỷ niệm hành trình Phố Cổ', icon: 'gift' },
    ],
    faq: [
      {
        question: 'Mystery Box là gì?',
        answer:
          'Hanoi Mystery Box là hộp trải nghiệm văn hóa – lịch sử kết hợp vật phẩm vật lý và trò chơi giải mã trực tuyến tại các địa danh thực tế của Hà Nội.',
      },
      {
        question: 'Có thể chơi theo nhóm không?',
        answer:
          'Hoàn toàn được! Một hộp lý tưởng cho nhóm 2–5 người cùng thảo luận, giải đố và check-in tại các điểm đến.',
      },
      {
        question: 'Thời gian giao hàng bao lâu?',
        answer: 'Nội thành Hà Nội giao trong 1–2 ngày làm việc; các tỉnh thành khác từ 3–5 ngày.',
      },
      {
        question: 'Hộp có hạn sử dụng không?',
        answer: 'Không giới hạn thời gian kích hoạt. Sau khi nhập mã, bạn có thể tạm dừng và tiếp tục bất kỳ lúc nào.',
      },
    ],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'prod-mystery-box-disan',
    name: 'Hanoi Mystery Box – Di sản Ngàn Năm',
    slug: 'mystery-box-di-san',
    routeSlug: 'di-san-ngan-nam',
    badgeText: 'Đề xuất cho gia đình',
    short_description: 'Hành trình qua Hồ Gươm, Văn Miếu – Quốc Tử Giám, Hoàng thành & Cột cờ Hà Nội.',
    description:
      'Phiên bản chuyên sâu về văn hiến Thăng Long. Bao gồm sổ tay di sản, thẻ bia Tiến sĩ mô phỏng, bộ thẻ giải mã chữ Nôm – Hán Việt cơ bản và vật phẩm bookmark đồng chạm Khuê Văn Các.',
    price: 420000,
    compare_price: 490000,
    cover_image: '/images/van-mieu.jpg',
    is_active: true,
    stock_quantity: 32,
    items_description: 'Sổ tay di sản, bộ thẻ mật mã Khuê Văn Các, bookmark đồng, mã kích hoạt.',
    highlights: ['3–4 giờ khám phá', 'Tích hợp kiến thức lịch sử', 'Kèm bookmark Khuê Văn Các'],
    contents: [
      { name: 'Sổ tay Di sản Ngàn Năm', description: 'Ghi chép tư liệu lịch sử và mật mã các di tích trọng điểm', icon: 'book' },
      { name: 'Thẻ giải mã Văn Miếu', description: 'Thước giải mã bằng giấy cứng cho câu đố bia Tiến sĩ', icon: 'key' },
      { name: 'Mã kích hoạt hành trình', description: 'Kích hoạt chuỗi câu đố Di sản Ngàn Năm trên web', icon: 'qr-code' },
      { name: 'Bookmark đồng Khuê Văn Các', description: 'Quà lưu niệm chạm khắc tinh xảo', icon: 'award' },
    ],
    faq: [
      {
        question: 'Có cần mua vé vào Văn Miếu khi chơi không?',
        answer: 'Bạn có thể giải trực tuyến hoặc kết hợp tham quan khuôn viên Văn Miếu (vé tham quan tự túc tại cổng).',
      },
      {
        question: 'Độ khó của bản Di sản Ngàn Năm ra sao?',
        answer: 'Mức Trung bình, rất phù hợp cho học sinh, sinh viên, gia đình và du khách yêu lịch sử.',
      },
    ],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
  {
    id: 'prod-mystery-box-bian',
    name: 'Hanoi Mystery Box – Hà Nội Bí Ẩn (Collector)',
    slug: 'mystery-box-ha-noi-bi-an',
    routeSlug: 'ha-noi-bi-an',
    badgeText: 'Phiên bản giới hạn',
    short_description: 'Thử thách cấp độ cao qua Cột cờ, Ô Quan Chưởng, Bảo tàng & Hồ Tây.',
    description:
      'Phiên bản cao cấp dành cho những nhà thám hiểm yêu thích câu đố mật mã phức tạp. Gồm nhiều chặng thử thách liên hoàn, đèn pin UV mini soi mực tàng hình, đĩa xoay mật mã Caesar bằng gỗ và chứng nhận bản cứng.',
    price: 490000,
    compare_price: 580000,
    cover_image: '/images/hero-hanoi.jpg',
    is_active: true,
    stock_quantity: 18,
    items_description: 'Đĩa xoay mật mã gỗ, đèn UV soi mật thư, 4 phong bì, bản đồ khổ lớn.',
    highlights: ['Chặng giải mã nâng cao', 'Kèm đĩa mật mã gỗ & đèn UV', 'Chứng nhận nhà thám hiểm'],
    contents: [
      { name: 'Đĩa xoay mật mã gỗ', description: 'Công cụ giải mã thông điệp bí ẩn theo phương pháp cổ điển', icon: 'compass' },
      { name: 'Đèn UV mini & mật thư ẩn', description: 'Soi dòng chữ ẩn giấu trên bản đồ Hà Nội Bí Ẩn', icon: 'sparkles' },
      { name: '4 Phong bì nhiệm vụ đặc biệt', description: 'Mở từng bước theo lộ trình từ Ba Đình đến Tây Hồ', icon: 'mail' },
      { name: 'Thẻ mã kích hoạt Collector', description: 'Mở khóa chế độ thử thách Hà Nội Bí Ẩn', icon: 'qr-code' },
    ],
    faq: [
      {
        question: 'Nên di chuyển bằng phương tiện gì cho tuyến này?',
        answer: 'Tuyến dài hơn các tuyến khác nên bạn có thể kết hợp đi xe máy, xe đạp hoặc xe buýt giữa các điểm.',
      },
    ],
    created_at: '2024-12-01T00:00:00Z',
    updated_at: '2024-12-01T00:00:00Z',
  },
];

export const INITIAL_PRODUCTS: ProductEdition[] = RAW_PRODUCTS.map((p) => ({
  ...p,
  cover_image: p.cover_image ? assetUrl(p.cover_image) : p.cover_image,
}));

export const DEMO_PUZZLES_BY_ROUTE: Record<string, DemoPuzzleData[]> = {
  'di-san-ngan-nam': [
    {
      id: 'demo-puzzle-1',
      routeSlug: 'di-san-ngan-nam',
      orderIndex: 0,
      title: 'Nhiệm vụ 1: Huyền thoại Hồ Gươm',
      locationName: 'Hồ Hoàn Kiếm',
      locationSlug: 'ho-hoan-kiem',
      question:
        'Trái tim của Hà Nội ẩn chứa một huyền thoại ngàn năm. Vị vua nào đã trao trả lại thanh kiếm thần cho Rùa Vàng tại Hồ Hoàn Kiếm?',
      difficulty: 'easy',
      points: 100,
      acceptedAnswers: ['le loi', 'vua le loi', 'le thai to', 'vua le thai to'],
      hints: [
        {
          level: 0,
          text: 'Đây là vị vua khai sáng triều Hậu Lê, lãnh đạo cuộc khởi nghĩa Lam Sơn (1418–1428).',
          pointsDeducted: 15,
        },
        {
          level: 1,
          text: 'Hồ Lục Thủy được đổi tên thành Hồ Hoàn Kiếm gắn liền với truyền thuyết của vị vua này.',
          pointsDeducted: 25,
        },
        {
          level: 2,
          text: 'Tên vị vua gồm 2 tiếng, họ Lê: "Lê ..."',
          pointsDeducted: 40,
        },
      ],
    },
    {
      id: 'demo-puzzle-2',
      routeSlug: 'di-san-ngan-nam',
      orderIndex: 1,
      title: 'Nhiệm vụ 2: Dấu ấn Nho học',
      locationName: 'Văn Miếu – Quốc Tử Giám',
      locationSlug: 'van-mieu-quoc-tu-giam',
      question:
        'Ngôi trường đại học đầu tiên của Việt Nam nằm tại 58 Quốc Tử Giám. Hãy cho biết Văn Miếu được xây dựng vào năm nào dưới triều Lý Thánh Tông?',
      difficulty: 'medium',
      points: 150,
      acceptedAnswers: ['1070', 'nam 1070'],
      hints: [
        {
          level: 0,
          text: 'Di tích được khởi dựng vào nửa cuối thế kỷ XI, trước khi lập Quốc Tử Giám (1076) đúng 6 năm.',
          pointsDeducted: 20,
        },
        {
          level: 1,
          text: 'Hãy lấy năm 1076 trừ đi 6 để có năm xây dựng Văn Miếu.',
          pointsDeducted: 35,
        },
        {
          level: 2,
          text: 'Con số có 4 chữ số bắt đầu bằng "107...".',
          pointsDeducted: 50,
        },
      ],
    },
    {
      id: 'demo-puzzle-3',
      routeSlug: 'di-san-ngan-nam',
      orderIndex: 2,
      title: 'Nhiệm vụ 3: Chứng nhân thép sông Hồng',
      locationName: 'Cầu Long Biên',
      locationSlug: 'cau-long-bien',
      question:
        'Cây cầu thép trăm tuổi bắc qua sông Hồng, từng mang tên Paul Doumer khi khánh thành năm 1902, ngày nay có tên gọi là gì?',
      difficulty: 'easy',
      points: 120,
      acceptedAnswers: ['cau long bien', 'long bien'],
      hints: [
        {
          level: 0,
          text: 'Tên cây cầu trùng với tên một quận ở bờ đông sông Hồng của Hà Nội.',
          pointsDeducted: 15,
        },
        {
          level: 1,
          text: 'Cây cầu do hãng Daydé & Pillé (Pháp) xây dựng và nối Hoàn Kiếm với quận ...',
          pointsDeducted: 25,
        },
        {
          level: 2,
          text: 'Hai chữ cái đầu của tên cầu là "Long ...".',
          pointsDeducted: 40,
        },
      ],
    },
  ],
  'hanh-trinh-pho-co': [
    {
      id: 'phoco-puzzle-1',
      routeSlug: 'hanh-trinh-pho-co',
      orderIndex: 0,
      title: 'Nhiệm vụ 1: Cây cầu son đỏ rực',
      locationName: 'Hồ Hoàn Kiếm',
      locationSlug: 'ho-hoan-kiem',
      question:
        'Trên Hồ Hoàn Kiếm, cây cầu gỗ sơn son dẫn vào đền Ngọc Sơn mang ý nghĩa "nơi ánh sáng mặt trời đậu lại". Tên cây cầu đó là gì?',
      difficulty: 'easy',
      points: 100,
      acceptedAnswers: ['the huc', 'cau the huc'],
      hints: [
        { level: 0, text: 'Cây cầu cong như con tôm, nối bờ đông hồ vào đảo Ngọc.', pointsDeducted: 15 },
        { level: 1, text: 'Cầu được danh sĩ Nguyễn Văn Siêu đặt tên vào năm 1865.', pointsDeducted: 25 },
        { level: 2, text: 'Tên cầu gồm hai tiếng: "Thê ...".', pointsDeducted: 40 },
      ],
    },
    {
      id: 'phoco-puzzle-2',
      routeSlug: 'hanh-trinh-pho-co',
      orderIndex: 1,
      title: 'Nhiệm vụ 2: Cánh cổng Đông Hà Môn',
      locationName: 'Ô Quan Chưởng',
      locationSlug: 'o-quan-chuong',
      question:
        'Cửa ô duy nhất còn tồn tại đến ngày nay trong 21 cửa ô của thành Thăng Long xưa có tên phổ biến là gì?',
      difficulty: 'easy',
      points: 120,
      acceptedAnswers: ['o quan chuong', 'quan chuong', 'dong ha mon'],
      hints: [
        { level: 0, text: 'Tên cửa ô gắn với vị quan Chưởng Cơ đã anh dũng bảo vệ thành năm 1873.', pointsDeducted: 15 },
        { level: 1, text: 'Cửa ô nằm ở ngã tư Hàng Chiếu – Thanh Hà – Đào Duy Từ.', pointsDeducted: 25 },
        { level: 2, text: 'Bắt đầu bằng chữ "Ô Quan ...".', pointsDeducted: 40 },
      ],
    },
    {
      id: 'phoco-puzzle-3',
      routeSlug: 'hanh-trinh-pho-co',
      orderIndex: 2,
      title: 'Nhiệm vụ 3: Nhịp cầu lịch sử',
      locationName: 'Cầu Long Biên',
      locationSlug: 'cau-long-bien',
      question: 'Cầu Long Biên chính thức được khánh thành và đưa vào sử dụng vào năm nào?',
      difficulty: 'medium',
      points: 150,
      acceptedAnswers: ['1902', 'nam 1902'],
      hints: [
        { level: 0, text: 'Cầu khởi công năm 1898 và hoàn thành sau 4 năm thi công.', pointsDeducted: 20 },
        { level: 1, text: 'Thuộc những năm đầu tiên của thế kỷ 20 (190X).', pointsDeducted: 35 },
        { level: 2, text: '1898 + 4 = ?', pointsDeducted: 50 },
      ],
    },
  ],
  'ha-noi-bi-an': [
    {
      id: 'bian-puzzle-1',
      routeSlug: 'ha-noi-bi-an',
      orderIndex: 0,
      title: 'Nhiệm vụ 1: Kỳ Đài 36 ô cửa',
      locationName: 'Cột cờ Hà Nội',
      locationSlug: 'cot-co-ha-noi',
      question:
        'Cột cờ Hà Nội gồm 3 tầng đế và thân cột hình bát giác. Công trình hoàn thành năm 1812 dưới triều vị vua nào của nhà Nguyễn?',
      difficulty: 'medium',
      points: 130,
      acceptedAnswers: ['gia long', 'vua gia long', 'nguyen anh'],
      hints: [
        { level: 0, text: 'Đây là vị hoàng đế sáng lập vương triều Nguyễn năm 1802.', pointsDeducted: 20 },
        { level: 1, text: 'Niên hiệu của ông gồm hai chữ: "Gia ...".', pointsDeducted: 35 },
        { level: 2, text: 'Vua Gia Long (Nguyễn Ánh).', pointsDeducted: 50 },
      ],
    },
    {
      id: 'bian-puzzle-2',
      routeSlug: 'ha-noi-bi-an',
      orderIndex: 1,
      title: 'Nhiệm vụ 2: Cánh cổng thành Thăng Long',
      locationName: 'Ô Quan Chưởng',
      locationSlug: 'o-quan-chuong',
      question: 'Ô Quan Chưởng được xây dựng lần đầu tiên dưới triều vua Lê Cảnh Hưng vào năm nào?',
      difficulty: 'hard',
      points: 170,
      acceptedAnswers: ['1749', 'nam 1749'],
      hints: [
        { level: 0, text: 'Niên đại nằm ở giữa thế kỷ XVIII (174X).', pointsDeducted: 25 },
        { level: 1, text: 'Năm Cảnh Hưng thứ 10.', pointsDeducted: 40 },
        { level: 2, text: '1749 là năm khởi dựng cửa ô Đông Hà.', pointsDeducted: 60 },
      ],
    },
    {
      id: 'bian-puzzle-3',
      routeSlug: 'ha-noi-bi-an',
      orderIndex: 2,
      title: 'Nhiệm vụ 3: Ngôi chùa cổ nhất bên Hồ Tây',
      locationName: 'Hồ Tây',
      locationSlug: 'ho-tay',
      question:
        'Nằm trên một bán đảo nhỏ phía đông Hồ Tây, ngôi chùa cổ nhất Hà Nội xây dựng từ thế kỷ VI tên là gì?',
      difficulty: 'medium',
      points: 150,
      acceptedAnswers: ['tran quoc', 'chua tran quoc'],
      hints: [
        { level: 0, text: 'Ban đầu chùa có tên Khai Quốc, sau được đổi tên dưới thời Lê Trung Hưng.', pointsDeducted: 20 },
        { level: 1, text: 'Nằm ngay sát đường Thanh Niên ngăn cách Hồ Tây và hồ Trúc Bạch.', pointsDeducted: 35 },
        { level: 2, text: 'Chùa Trấn ...', pointsDeducted: 50 },
      ],
    },
  ],
};

export const INITIAL_ACTIVATION_CODES: DemoActivationCodeRecord[] = [
  {
    id: 'act-demo-code-0001',
    code: 'HMB-DEMO-2024',
    routeSlug: 'di-san-ngan-nam',
    routeName: 'Di sản Ngàn Năm',
    maxUses: 9999,
    currentUses: 12,
    isActive: true,
    expiresAt: null,
  },
  {
    id: 'act-demo-code-0002',
    code: 'DEMO',
    routeSlug: 'di-san-ngan-nam',
    routeName: 'Di sản Ngàn Năm',
    maxUses: 9999,
    currentUses: 8,
    isActive: true,
    expiresAt: null,
  },
  {
    id: 'act-phoco-code-0003',
    code: 'HMB-PHOCO-2025',
    routeSlug: 'hanh-trinh-pho-co',
    routeName: 'Hành trình Phố Cổ',
    maxUses: 9999,
    currentUses: 5,
    isActive: true,
    expiresAt: null,
  },
  {
    id: 'act-bian-code-0004',
    code: 'HMB-BIAN-2025',
    routeSlug: 'ha-noi-bi-an',
    routeName: 'Hà Nội Bí Ẩn',
    maxUses: 9999,
    currentUses: 3,
    isActive: true,
    expiresAt: null,
  },
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: '1',
    name: 'Minh Anh',
    rating: 5,
    title: 'Cuối tuần đáng nhớ cùng nhóm bạn',
    content:
      'Trải nghiệm tuyệt vời! Mình và nhóm 4 người đã có một ngày cuối tuần đáng nhớ khi khám phá Hà Nội qua Mystery Box. Các câu đố rất sáng tạo, giúp hiểu thêm về lịch sử thành phố theo cách thú vị nhất.',
    date: '2024-12-15',
    route: 'Hành trình Phố Cổ',
    isSample: true,
    isApproved: true,
    helpfulCount: 14,
  },
  {
    id: '2',
    name: 'Thanh Hùng',
    rating: 5,
    title: 'Ý tưởng du lịch văn hóa mới mẻ',
    content:
      'Lần đầu thấy sản phẩm du lịch sáng tạo như thế này ở Việt Nam. Rất phù hợp cho bạn trẻ muốn tìm hiểu văn hóa mà không nhàm chán. Đặc biệt là phần giải mã về Hồ Hoàn Kiếm rất hay.',
    date: '2024-12-10',
    route: 'Di sản Ngàn Năm',
    isSample: true,
    isApproved: true,
    helpfulCount: 9,
  },
  {
    id: '3',
    name: 'Thu Hà',
    rating: 4,
    title: 'Đóng gói đẹp, nhiều chi tiết tinh tế',
    content:
      'Mystery Box rất đẹp, chất lượng. Các vật phẩm được thiết kế cẩn thận. Hành trình giúp mình khám phá nhiều góc Hà Nội chưa biết đến. Chỉ tiếc là giao hàng hơi chậm một chút vào cuối tuần.',
    date: '2024-12-05',
    route: 'Hành trình Phố Cổ',
    isSample: true,
    isApproved: true,
    helpfulCount: 7,
  },
  {
    id: '4',
    name: 'Quang Minh',
    rating: 5,
    title: 'Cách học lịch sử sống động cho cả nhà',
    content:
      'Chơi cùng gia đình rất vui. Các bé rất thích phần giải mã và hỏi nhiều câu hỏi về lịch sử sau khi chơi. Đây là cách tìm hiểu lịch sử Hà Nội thú vị nhất mình từng trải nghiệm.',
    date: '2024-11-28',
    route: 'Di sản Ngàn Năm',
    isSample: true,
    isApproved: true,
    helpfulCount: 12,
  },
  {
    id: '5',
    name: 'Phương Linh',
    rating: 5,
    title: 'Quà tặng sinh nhật rất ý nghĩa',
    content:
      'Mua làm quà cho bạn thân nhân dịp sinh nhật. Bạn ấy rất thích và đã rủ cả nhóm đi khám phá Hà Nội cùng nhau. Hộp đóng gói sang trọng, rất xứng đáng làm quà tặng.',
    date: '2024-11-20',
    route: 'Hà Nội Bí Ẩn',
    isSample: true,
    isApproved: true,
    helpfulCount: 8,
  },
  {
    id: '6',
    name: 'Trung Kiên',
    rating: 4,
    title: 'Câu đố vừa sức, gợi ý hợp lý',
    content:
      'Trải nghiệm tốt, câu đố thách thức vừa phải. Đặc biệt thích phần đến Văn Miếu và giải câu đố về lịch sử giáo dục Việt Nam. Sẽ mua thêm cho các hành trình tiếp theo.',
    date: '2024-11-15',
    route: 'Di sản Ngàn Năm',
    isSample: true,
    isApproved: true,
    helpfulCount: 5,
  },
];

export function normalizeVietnameseAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
