# HANOI MYSTERY BOX 🏮

**Mở hộp bí ẩn – Khám phá Hà Nội**

Nền tảng khám phá Hà Nội kết hợp bán Mystery Box và trò chơi giải mã địa danh lịch sử độc đáo.

---

## 🌟 Tính năng

- **Mystery Box** – Sản phẩm hộp bí ẩn chứa vật phẩm khám phá Hà Nội
- **Khám phá địa danh** – Thư viện 6+ địa danh lịch sử Hà Nội với bản đồ tương tác
- **Trò chơi giải mã** – Nhập mã kích hoạt → khám phá nhiệm vụ → giải câu đố theo thứ tự
- **Hệ thống gợi ý** – Nhiều cấp độ gợi ý, tính điểm tự động
- **Đặt hàng** – Giỏ hàng, thanh toán COD / chuyển khoản, theo dõi đơn
- **Tài khoản** – Lịch sử đơn hàng, lịch sử chơi, chứng nhận hoàn thành
- **Admin Dashboard** – Quản lý toàn diện đơn hàng, địa danh, câu đố, mã kích hoạt

---

## 🛠️ Công nghệ

| Công nghệ | Mục đích |
|-----------|----------|
| Next.js 15 (App Router) | Framework chính |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Supabase | PostgreSQL, Auth, Storage |
| Leaflet + OpenStreetMap | Bản đồ tương tác |
| React Hook Form + Zod | Xử lý form và validation |
| Framer Motion | Animations |
| Lucide React | Icons |

---

## 📋 Yêu cầu

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- Tài khoản **Supabase** (miễn phí)

---

## 🚀 Cài đặt

### 1. Clone repository

```bash
git clone https://github.com/your-username/hanoi-mystery-box.git
cd hanoi-mystery-box
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Cấu hình biến môi trường

```bash
cp .env.example .env.local
```

Mở file `.env.local` và điền các giá trị:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. Khởi tạo Supabase

#### a. Tạo project Supabase
1. Đăng nhập tại [supabase.com](https://supabase.com)
2. Tạo project mới
3. Lấy `Project URL` và `anon key` từ **Settings > API**
4. Lấy `service_role key` từ **Settings > API** (giữ bí mật!)

#### b. Chạy migration SQL
1. Vào **SQL Editor** trong Supabase Dashboard
2. Tạo query mới, dán nội dung file `supabase/migrations/001_initial_schema.sql`
3. Nhấn **Run**

#### c. Chạy seed data (tùy chọn – dữ liệu mẫu)
1. Tạo query mới, dán nội dung file `supabase/seed/seed.sql`
2. Nhấn **Run**

> ⚠️ **Lưu ý:** Seed data là dữ liệu mẫu cho môi trường development, không phải dữ liệu thật.

#### d. Cấu hình Storage (tùy chọn)
1. Vào **Storage** trong Supabase Dashboard
2. Tạo các bucket: `location-images`, `product-images`, `avatars`
3. Đặt quyền public read cho `location-images` và `product-images`

### 5. Chạy development server

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000)

---

## 🏗️ Cấu trúc dự án

```
hanoi-mystery-box/
├── public/
│   ├── robots.txt
│   └── images/
├── src/
│   ├── app/
│   │   ├── (auth)/              # Login, Register
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (main)/              # Public pages
│   │   │   ├── page.tsx         # Trang chủ
│   │   │   ├── box/             # Sản phẩm
│   │   │   ├── explore/         # Khám phá địa danh
│   │   │   │   └── [slug]/      # Chi tiết địa điểm
│   │   │   ├── map/             # Bản đồ tương tác
│   │   │   ├── how-to-play/     # Hướng dẫn chơi
│   │   │   ├── play/            # Trò chơi giải mã
│   │   │   ├── checkout/        # Đặt hàng
│   │   │   ├── reviews/         # Đánh giá
│   │   │   ├── contact/         # Liên hệ
│   │   │   ├── faq/             # FAQ
│   │   │   ├── account/         # Tài khoản người dùng
│   │   │   ├── privacy/         # Chính sách bảo mật
│   │   │   ├── terms/           # Điều khoản sử dụng
│   │   │   └── shipping/        # Chính sách vận chuyển
│   │   ├── admin/               # Quản trị (protected)
│   │   │   ├── page.tsx         # Dashboard
│   │   │   ├── orders/
│   │   │   ├── products/
│   │   │   ├── locations/
│   │   │   ├── categories/
│   │   │   ├── puzzles/
│   │   │   ├── codes/
│   │   │   ├── players/
│   │   │   ├── reviews/
│   │   │   ├── customers/
│   │   │   └── content/
│   │   ├── api/
│   │   │   ├── auth/callback/   # Supabase auth callback
│   │   │   ├── orders/          # Tạo đơn hàng
│   │   │   ├── contact/         # Gửi tin nhắn liên hệ
│   │   │   ├── reviews/         # Quản lý đánh giá
│   │   │   └── game/
│   │   │       ├── activate/    # Kích hoạt mã
│   │   │       ├── submit/      # Nộp đáp án
│   │   │       └── hint/        # Yêu cầu gợi ý
│   │   ├── sitemap.ts
│   │   ├── not-found.tsx
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/                  # Base UI components
│   │   ├── layout/              # Header, Footer
│   │   ├── home/                # Homepage sections
│   │   ├── explore/             # Explore page components
│   │   ├── map/                 # Map components
│   │   └── admin/               # Admin components
│   ├── hooks/
│   │   ├── use-auth.tsx
│   │   └── use-cart.tsx
│   ├── lib/
│   │   ├── supabase-client.ts
│   │   ├── supabase-server.ts
│   │   ├── utils.ts
│   │   └── validations.ts
│   ├── types/
│   │   └── index.ts
│   ├── constants/
│   │   └── index.ts
│   └── middleware.ts
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql
│   └── seed/
│       └── seed.sql
├── .env.example
├── .env.local          # Không commit file này!
├── .gitignore
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 👤 Phân quyền Admin

Để cấp quyền admin cho tài khoản:

1. Đăng ký tài khoản bình thường tại `/register`
2. Vào **Supabase Dashboard > Table Editor > profiles**
3. Tìm tài khoản và đổi cột `role` từ `'user'` thành `'admin'`
4. Truy cập `/admin` với tài khoản này

---

## 🎮 Demo Chơi Game

Dùng mã kích hoạt demo: **`HMB-DEMO-2024`** hoặc **`DEMO`**

Truy cập `/play` → Nhập mã → Bắt đầu hành trình khám phá.

> Mã thật được in trong hộp sản phẩm thực tế.

---

## 🌐 Triển khai lên Vercel

### 1. Push code lên GitHub (đảm bảo `.env.local` đã được .gitignore)

### 2. Connect với Vercel
1. Vào [vercel.com](https://vercel.com) → Import repository
2. Chọn **Next.js** framework preset

### 3. Thêm biến môi trường
Trong Vercel Dashboard > Settings > Environment Variables, thêm:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SITE_URL` (URL production của bạn)

### 4. Deploy
Vercel sẽ tự động build và deploy.

---

## 📝 Scripts

```bash
npm run dev          # Development server (http://localhost:3000)
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint check
npm run type-check   # TypeScript type check
```

---

## 🔒 Bảo mật

- **Đáp án câu đố** được lưu dưới dạng SHA-256 hash, không bao giờ gửi về frontend
- **Service role key** chỉ dùng trong API routes phía server
- **RLS** (Row Level Security) được bật cho tất cả bảng dữ liệu nhạy cảm
- **Rate limiting** trên các API quan trọng (contact form, game submit)
- **Không có cổng thanh toán thật** – chỉ hỗ trợ COD và chuyển khoản thủ công

---

## ⚠️ Lưu ý quan trọng

- **Dữ liệu seed** là dữ liệu mẫu chỉ dành cho development. Thông tin lịch sử được tham khảo từ nguồn đáng tin cậy.
- **Tọa độ GPS** của 6 địa danh đã được xác minh qua OpenStreetMap.
- **Đánh giá khách hàng** trên trang frontend chỉ hiển thị khi có đánh giá thật được admin phê duyệt.
- **Giá sản phẩm** trong database là dữ liệu mẫu, cần cập nhật trước khi ra mắt chính thức.

---

## 📄 License

© 2024 Hanoi Mystery Box. All rights reserved.
