// Site-wide constants for Hanoi Mystery Box

export const SITE_CONFIG = {
  name: 'Hanoi Mystery Box',
  tagline: 'Unlock the Secrets of Hanoi',
  sloganVi: 'Mở hộp bí ẩn – Khám phá Hà Nội',
  description:
    'Nền tảng khám phá văn hóa, lịch sử và địa danh Hà Nội thông qua các hộp bí ẩn và trò chơi giải mã.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'https://tahutrong300907-a11y.github.io/hanoi-mystery-box',
  email: 'tahutrong300907@gmail.com',
  phone: '0329 854 509',
  address: 'Hà Nội, Việt Nam',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61596576432770',
    instagram: 'https://www.facebook.com/profile.php?id=61596576432770',
    tiktok: 'https://www.facebook.com/profile.php?id=61596576432770',
    youtube: 'https://www.facebook.com/profile.php?id=61596576432770',
  },
};

export const NAV_ITEMS = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Mystery Box', href: '/box' },
  { label: 'Khám phá', href: '/explore' },
  { label: 'Bản đồ', href: '/map' },
  { label: 'Chơi ngay', href: '/play' },
  { label: 'Cách chơi', href: '/how-to-play' },
  { label: 'Đánh giá', href: '/reviews' },
  { label: 'Liên hệ', href: '/contact' },
];

export const LOCATION_CATEGORIES = [
  {
    name: 'Di tích lịch sử và văn hóa',
    slug: 'di-tich-lich-su',
    icon: 'Landmark',
  },
  {
    name: 'Kiến trúc và nghệ thuật',
    slug: 'kien-truc-nghe-thuat',
    icon: 'Building2',
  },
  {
    name: 'Di sản văn hóa',
    slug: 'di-san-van-hoa',
    icon: 'Crown',
  },
  {
    name: 'Làng nghề truyền thống',
    slug: 'lang-nghe',
    icon: 'Hammer',
  },
  {
    name: 'Thiên nhiên và sinh thái',
    slug: 'thien-nhien',
    icon: 'TreePine',
  },
  {
    name: 'Bảo tàng và triển lãm',
    slug: 'bao-tang',
    icon: 'GalleryHorizontalEnd',
  },
  {
    name: 'Ẩm thực và đời sống',
    slug: 'am-thuc',
    icon: 'UtensilsCrossed',
  },
];

export const GAME_RULES = {
  maxAttempts: 5,
  hintLevels: 3,
  rateLimit: {
    maxSubmissions: 10,
    windowSeconds: 60,
  },
};

export const SHIPPING_FEE = {
  hanoi: 25000,
  other: 35000,
};

export const ORDER_STATUS_FLOW = [
  'pending',
  'confirmed',
  'shipping',
  'delivered',
] as const;

export const PLACEHOLDER_IMAGE = '/images/hero-hanoi.jpg';
