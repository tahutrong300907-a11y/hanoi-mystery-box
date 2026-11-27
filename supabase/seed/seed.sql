-- ============================================================
-- HANOI MYSTERY BOX – Sample / Demo Data
-- WARNING: This is SAMPLE DATA for development purposes only.
-- All prices, quantities, and reviews are marked as demo data.
-- Do NOT use as real production data.
-- ============================================================

-- ============================================================
-- Location Categories (7 categories)
-- ============================================================
INSERT INTO public.location_categories (id, name, slug, description, icon, color) VALUES
  ('cat-hist-0001-0000-000000000001', 'Di tích lịch sử & Văn hóa', 'di-tich-lich-su', 'Các di tích lịch sử, danh lam thắng cảnh mang đậm dấu ấn lịch sử dân tộc', 'landmark', '#8B1A1A'),
  ('cat-arch-0001-0000-000000000002', 'Kiến trúc & Nghệ thuật', 'kien-truc-nghe-thuat', 'Công trình kiến trúc độc đáo, tác phẩm nghệ thuật và không gian sáng tạo', 'building-2', '#B8860B'),
  ('cat-heri-0001-0000-000000000003', 'Di sản văn hóa', 'di-san-van-hoa', 'Các di sản văn hóa được UNESCO công nhận và bảo tồn', 'scroll', '#1A6B3C'),
  ('cat-craf-0001-0000-000000000004', 'Làng nghề truyền thống', 'lang-nghe-truyen-thong', 'Các làng nghề thủ công mỹ nghệ lâu đời của Hà Nội', 'scissors', '#7B4F2E'),
  ('cat-natu-0001-0000-000000000005', 'Thiên nhiên & Sinh thái', 'thien-nhien-sinh-thai', 'Hồ, công viên, không gian xanh và cảnh quan thiên nhiên Hà Nội', 'trees', '#2D7A4A'),
  ('cat-muse-0001-0000-000000000006', 'Bảo tàng & Triển lãm', 'bao-tang-trien-lam', 'Bảo tàng lịch sử, nghệ thuật, khoa học và không gian triển lãm', 'museum', '#4A4A8B'),
  ('cat-food-0001-0000-000000000007', 'Ẩm thực & Đời sống', 'am-thuc-doi-song', 'Phố ẩm thực, chợ truyền thống, không gian cà phê và đời sống đô thị Hà Nội', 'utensils', '#D4760B')
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- Locations (6 verified Hanoi landmarks)
-- Source: Wikipedia, official government tourism portals
-- Coordinates verified via OpenStreetMap
-- ============================================================
INSERT INTO public.locations (
  id, category_id, name, slug, short_desc, description, history,
  address, district, latitude, longitude,
  cover_image, is_featured, is_published, opening_hours, admission_fee
) VALUES

-- 1. Hồ Hoàn Kiếm
(
  'loc-hoan-kiem-000000000000001',
  'cat-hist-0001-0000-000000000001',
  'Hồ Hoàn Kiếm',
  'ho-hoan-kiem',
  'Trái tim của Hà Nội – nơi lưu giữ huyền thoại thanh kiếm thần và Rùa Vàng.',
  'Hồ Hoàn Kiếm (hay còn gọi là Hồ Gươm) là một hồ nước nằm ở trung tâm quận Hoàn Kiếm, Hà Nội. Hồ có diện tích khoảng 12 ha, là biểu tượng văn hóa và tâm linh của người Hà Nội. Giữa hồ có Tháp Rùa cổ kính, là hình ảnh đặc trưng không thể nhầm lẫn của thủ đô. Phía bắc hồ là Đền Ngọc Sơn được nối với bờ bằng cầu Thê Húc màu đỏ son rực rỡ.',
  'Theo truyền thuyết, sau khi vua Lê Lợi đánh đuổi quân Minh xâm lược và lên ngôi vua (1428), ông đang thuyền trên hồ thì Rùa Vàng nổi lên đòi lại thanh kiếm thần – vũ khí đã giúp ông chiến thắng. Từ đó hồ có tên Hồ Hoàn Kiếm (Hồ Trả Gươm). Trước đó, hồ được gọi là Lục Thủy vì nước xanh biếc quanh năm.',
  'Đinh Tiên Hoàng, Hoàn Kiếm',
  'Hoàn Kiếm',
  21.0285, 105.8542,
  NULL,
  TRUE, TRUE,
  'Mở cửa cả ngày (khu vực quanh hồ). Đền Ngọc Sơn: 8:00 – 17:30 hàng ngày.',
  'Vào hồ: Miễn phí. Đền Ngọc Sơn: 30.000 đồng/người (người lớn), 15.000 đồng/người (trẻ em)'
),

-- 2. Văn Miếu – Quốc Tử Giám
(
  'loc-van-mieu-00000000000000002',
  'cat-hist-0001-0000-000000000001',
  'Văn Miếu – Quốc Tử Giám',
  'van-mieu-quoc-tu-giam',
  'Trường đại học đầu tiên của Việt Nam, biểu tượng của tinh hoa giáo dục ngàn năm.',
  'Văn Miếu – Quốc Tử Giám là quần thể di tích lịch sử–văn hóa nằm tại quận Đống Đa, Hà Nội. Đây là nơi thờ Khổng Tử và các bậc hiền triết Nho học, đồng thời là trường đại học đầu tiên của Việt Nam. Quần thể gồm năm lớp không gian, trong đó nổi bật là Khuê Văn Các, 82 bia tiến sĩ ghi danh các vị đỗ đại khoa từ 1442 đến 1779, và nhà Thái Học.',
  'Văn Miếu được xây dựng năm 1070 dưới triều Lý Thánh Tông, ban đầu để thờ Khổng Tử. Đến năm 1076, vua Lý Nhân Tông cho lập Quốc Tử Giám – trường học dành cho con em quý tộc và quan lại. Dần dần, trường mở rộng tiếp nhận con em dân thường tài giỏi. Qua nhiều triều đại Lý, Trần, Lê, đây là trung tâm giáo dục của cả nước suốt hơn 700 năm.',
  '58 Quốc Tử Giám, Đống Đa',
  'Đống Đa',
  21.0275, 105.8356,
  NULL,
  TRUE, TRUE,
  'Thứ 3 – Chủ nhật: 8:00 – 17:00 (mùa hè đến 17:30). Thứ 2 nghỉ.',
  '30.000 đồng/người (người lớn), 15.000 đồng/người (trẻ em dưới 15 tuổi)'
),

-- 3. Cột cờ Hà Nội
(
  'loc-cot-co-000000000000000003',
  'cat-hist-0001-0000-000000000001',
  'Cột cờ Hà Nội',
  'cot-co-ha-noi',
  'Biểu tượng kiêu hãnh của Thăng Long – Hà Nội, chứng nhân lịch sử dân tộc.',
  'Cột cờ Hà Nội (Kỳ Đài Hà Nội) là một trong số ít công trình kiến trúc thời Nguyễn còn tương đối nguyên vẹn ở Hà Nội. Công trình nằm trong khuôn viên Bảo tàng Lịch sử Quân sự Việt Nam. Cột cờ cao 33,4 m (kể cả cột cờ), được xây dựng bằng gạch nung theo kiến trúc truyền thống Việt Nam, bao gồm ba tầng đế và một thân cột hình trụ.  Từ trên đỉnh cột, du khách có thể quan sát toàn cảnh thành phố.',
  'Cột cờ được xây dựng từ năm 1805 đến 1812 dưới triều vua Gia Long nhà Nguyễn, trên nền đất của Kinh thành Thăng Long cũ. Qua nhiều thế kỷ, đây là nơi treo cờ quan trọng. Ngày 10/10/1954, lá cờ đỏ sao vàng được kéo lên tại đây đánh dấu ngày Hà Nội được giải phóng – một sự kiện lịch sử trọng đại mà người Hà Nội không bao giờ quên.',
  '28A Điện Biên Phủ, Ba Đình',
  'Ba Đình',
  21.0292, 105.8396,
  NULL,
  TRUE, TRUE,
  'Thứ 3, Thứ 4, Thứ 6, Thứ 7: 8:00 – 11:30 và 13:00 – 16:30. Thứ 2, Thứ 5 nghỉ.',
  '40.000 đồng/người (người lớn), 20.000 đồng/người (học sinh, sinh viên)'
),

-- 4. Cầu Long Biên
(
  'loc-cau-long-bien-000000000004',
  'cat-arch-0001-0000-000000000002',
  'Cầu Long Biên',
  'cau-long-bien',
  'Nhân chứng lịch sử bắc qua sông Hồng – cây cầu thép trăm tuổi mang hồn Hà Nội.',
  'Cầu Long Biên là cây cầu thép bắc qua sông Hồng nối quận Hoàn Kiếm với quận Long Biên. Cầu dài 1.862 m với 19 nhịp dầm thép hình vòm, được thiết kế bởi hãng Daydé & Pillé (Pháp) với phong cách Art Nouveau. Ngày nay, cầu chỉ dành cho xe đạp, xe máy và người đi bộ. Đây là điểm chụp ảnh nổi tiếng với tầm nhìn tuyệt đẹp ra sông Hồng và Hà Nội về đêm.',
  'Cầu được khởi công năm 1898 và hoàn thành năm 1902 dưới thời Pháp thuộc, ban đầu mang tên "Cầu Doumer" theo tên Toàn quyền Paul Doumer. Đây từng là cây cầu dài nhất Đông Dương. Trong chiến tranh Việt Nam, cầu Long Biên đã bị ném bom nhiều lần nhưng kiên cường được sửa chữa và tiếp tục hoạt động. Vết tích những lần sửa chữa vẫn còn rõ trên thân cầu ngày nay.',
  'Phố Hàng Đậu, Hoàn Kiếm (đầu cầu phía Nam)',
  'Hoàn Kiếm',
  21.0425, 105.8528,
  NULL,
  TRUE, TRUE,
  'Mở cửa 24/7 (lưu ý chỉ dành cho xe đạp, xe máy và người đi bộ).',
  'Miễn phí'
),

-- 5. Ô Quan Chưởng
(
  'loc-o-quan-chuong-00000000005',
  'cat-hist-0001-0000-000000000001',
  'Ô Quan Chưởng',
  'o-quan-chuong',
  'Cửa ô duy nhất còn sót lại của Hà Nội xưa – cánh cổng ngàn tuổi vào lòng thành phố.',
  'Ô Quan Chưởng (hay Đông Hà Môn) là cửa ô duy nhất còn lại của thành Thăng Long – Hà Nội trong số 21 cửa ô xưa. Công trình xây dựng bằng gạch theo lối kiến trúc thành lũy truyền thống, gồm cổng chính phía dưới và vọng lâu hai tầng phía trên. Ô được đặt tên Quan Chưởng để tưởng nhớ một vị quan cai quản cửa ô đã anh dũng chống lại quân Pháp đến cùng.',
  'Ô Quan Chưởng được xây dựng năm 1749 dưới triều Lê Cảnh Hưng. Đây từng là cửa ô phía đông của thành Thăng Long, nơi người dân buôn bán và ra vào thành. Năm 1817, dưới triều Gia Long, ô được tu sửa và xây thêm vọng lâu. Trên cổng hiện còn tấm biển đá ghi lệnh cấm lính tráng sách nhiễu dân chúng qua lại.',
  'Phố Ô Quan Chưởng, Hoàn Kiếm',
  'Hoàn Kiếm',
  21.0366, 105.8536,
  NULL,
  TRUE, TRUE,
  'Mở cửa cả ngày.',
  'Miễn phí'
),

-- 6. Hồ Tây
(
  'loc-ho-tay-0000000000000000006',
  'cat-natu-0001-0000-000000000005',
  'Hồ Tây',
  'ho-tay',
  'Hồ nước ngọt lớn nhất Hà Nội – không gian thư giãn lãng mạn giữa lòng thành phố.',
  'Hồ Tây là hồ nước ngọt tự nhiên lớn nhất Hà Nội, với diện tích khoảng 500 ha và chu vi khoảng 17 km. Hồ nằm ở phía tây bắc nội thành, thuộc quận Tây Hồ. Xung quanh hồ có nhiều ngôi đền chùa cổ kính như Phủ Tây Hồ, chùa Trấn Quốc (một trong những ngôi chùa lâu đời nhất Việt Nam). Khu vực quanh hồ hiện là một trong những địa điểm vui chơi, ẩm thực, cà phê sầm uất nhất Hà Nội.',
  'Hồ Tây từng là khúc sông Hồng cũ bị tách ra qua thời gian địa lý. Trong lịch sử, khu vực này còn gọi là Dâm Đàm (hồ sương mù) hay Lãng Bạc, là nơi nhiều vị vua chúa lui tới nghỉ ngơi, săn bắn. Chùa Trấn Quốc ven hồ được xây từ thời Lý Nam Đế (thế kỷ 6), là một trong những ngôi chùa cổ nhất Việt Nam.',
  'Đường Thanh Niên / Đường Tây Hồ, Tây Hồ',
  'Tây Hồ',
  21.0583, 105.8232,
  NULL,
  TRUE, TRUE,
  'Mở cửa cả ngày. Chùa Trấn Quốc: 8:00 – 17:00.',
  'Khu vực hồ: Miễn phí. Chùa Trấn Quốc: Miễn phí.'
)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- Sample Route (Demo)
-- ============================================================
INSERT INTO public.routes (id, name, slug, description, difficulty, duration, is_active)
VALUES (
  'route-demo-0000-0000-000000000001',
  'Hành trình Hà Nội Cổ Kính',
  'hanh-trinh-ha-noi-co-kinh',
  'Khám phá những di tích lịch sử lâu đời nhất của Thăng Long – Hà Nội qua các thử thách giải mã hấp dẫn.',
  'medium',
  180,
  TRUE
) ON CONFLICT (id) DO NOTHING;

-- Route locations
INSERT INTO public.route_locations (route_id, location_id, order_index) VALUES
  ('route-demo-0000-0000-000000000001', 'loc-hoan-kiem-000000000000001', 0),
  ('route-demo-0000-0000-000000000001', 'loc-van-mieu-00000000000000002', 1),
  ('route-demo-0000-0000-000000000001', 'loc-cot-co-000000000000000003', 2)
ON CONFLICT (route_id, location_id) DO NOTHING;

-- ============================================================
-- Demo Puzzles (Câu đố mẫu – KHÔNG phải câu đố chính thức)
-- Note: answer_hash is SHA-256 of the normalized answer
-- Puzzle 1 answer: "le loi" → normalized → sha256
-- Puzzle 2 answer: "1070"
-- Puzzle 3 answer: "long bien"
-- ============================================================
INSERT INTO public.puzzles (id, route_id, location_id, title, description, puzzle_type, answer_hash, points, order_index)
VALUES
(
  'puz-demo-001-0000-000000000001',
  'route-demo-0000-0000-000000000001',
  'loc-hoan-kiem-000000000000001',
  'Nhiệm vụ 1: Hồ Hoàn Kiếm',
  'Trái tim của Hà Nội ẩn chứa một huyền thoại ngàn năm. Hãy tìm đến nơi rùa thiêng ngủ giấc, nơi thanh kiếm được trao lại cho trời đất. Trả lời câu hỏi sau: Vị vua nào đã trả lại kiếm thần cho Rùa Vàng tại hồ này?',
  'text',
  -- SHA-256 of "le loi" (normalized, no diacritics)
  encode(digest('le loi', 'sha256'), 'hex'),
  100,
  0
),
(
  'puz-demo-002-0000-000000000002',
  'route-demo-0000-0000-000000000001',
  'loc-van-mieu-00000000000000002',
  'Nhiệm vụ 2: Văn Miếu – Quốc Tử Giám',
  'Nơi đây từng là trường đại học của cả đất nước, nơi đào tạo nhân tài cho muôn đời. Hãy tìm câu trả lời: Văn Miếu được xây dựng vào năm nào?',
  'number',
  encode(digest('1070', 'sha256'), 'hex'),
  100,
  1
),
(
  'puz-demo-003-0000-000000000003',
  'route-demo-0000-0000-000000000001',
  'loc-cau-long-bien-000000000004',
  'Nhiệm vụ 3: Chứng nhân lịch sử',
  'Có một cây cầu thép trăm tuổi, bắc qua dòng sông lớn nhất miền Bắc, từng là cây cầu dài nhất Đông Dương. Hãy cho biết tên cây cầu đó.',
  'text',
  encode(digest('long bien', 'sha256'), 'hex'),
  100,
  2
)
ON CONFLICT (id) DO NOTHING;

-- Demo puzzle hints
INSERT INTO public.puzzle_hints (puzzle_id, hint_text, hint_order, points_deducted) VALUES
-- Puzzle 1 hints
('puz-demo-001-0000-000000000001', 'Đây là vị vua khai sáng nhà Lê. Ông nổi tiếng với cuộc khởi nghĩa chống quân Minh xâm lược từ năm 1418.', 0, 20),
('puz-demo-001-0000-000000000001', 'Tên ông gắn liền với "Hội thề Lũng Nhai" và chiến thắng lịch sử năm 1428, lên ngôi Hoàng đế.', 1, 30),
-- Puzzle 2 hints
('puz-demo-002-0000-000000000002', 'Đây là thời kỳ nhà Lý trị vì. Con số này cách năm 2024 hơn 950 năm.', 0, 20),
('puz-demo-002-0000-000000000002', 'Vua Lý Thánh Tông cho xây Văn Miếu trước, 6 năm sau Vua Lý Nhân Tông lập Quốc Tử Giám (1076).', 1, 30),
-- Puzzle 3 hints
('puz-demo-003-0000-000000000003', 'Đây là công trình do người Pháp xây dựng, hoàn thành năm 1902. Nó bắc qua sông Hồng và mang tên một vùng đất phía đông Hà Nội.', 0, 20),
('puz-demo-003-0000-000000000003', 'Cây cầu này ban đầu được đặt theo tên Toàn quyền Đông Dương Paul Doumer, sau 1954 được đổi tên.', 1, 30)
ON CONFLICT DO NOTHING;

-- ============================================================
-- Demo Activation Code
-- ============================================================
INSERT INTO public.activation_codes (id, code, route_id, max_uses, is_active)
VALUES (
  'act-demo-code-0000-000000000001',
  'HMB-DEMO-2024',
  'route-demo-0000-0000-000000000001',
  9999,
  TRUE
) ON CONFLICT (code) DO NOTHING;

-- ============================================================
-- Sample Product (Dữ liệu mẫu – chưa phải sản phẩm thật)
-- ============================================================
INSERT INTO public.products (id, name, slug, description, price, original_price, stock_quantity, is_available, is_featured, contents)
VALUES (
  'prod-mystery-box-0000000000001',
  'Hanoi Mystery Box – Standard Edition (Dữ liệu mẫu)',
  'hanoi-mystery-box-standard',
  'Hộp bí ẩn khám phá Hà Nội phiên bản tiêu chuẩn. Bao gồm các vật phẩm thú vị và mã kích hoạt trò chơi giải mã độc đáo. Lưu ý: Giá và nội dung là dữ liệu mẫu, chưa phải thông tin chính thức.',
  350000,
  420000,
  0,  -- stock 0 until officially launched
  FALSE,  -- not available until launch
  TRUE,
  '[
    {"name": "Bản đồ Hà Nội bí ẩn", "description": "Bản đồ tay được thiết kế riêng với các dấu hiệu ẩn", "icon": "map"},
    {"name": "Phong bì chứa gợi ý", "description": "3 phong bì niêm phong chứa gợi ý cho từng nhiệm vụ", "icon": "mail"},
    {"name": "Mã QR kích hoạt", "description": "Mã QR để bắt đầu hành trình giải mã trực tuyến", "icon": "qr-code"},
    {"name": "Sổ tay hành trình", "description": "Quyển sổ ghi chép và hướng dẫn chơi", "icon": "book"},
    {"name": "Vật phẩm lưu niệm Hà Nội", "description": "Móc khóa hoặc huy hiệu in hình địa danh Hà Nội", "icon": "gift"}
  ]'::jsonb
) ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- Note: Reviews are NOT seeded — only real approved reviews
-- should appear. The frontend shows sample reviews with clear
-- "(Đánh giá mẫu)" labels for demonstration purposes only.
-- ============================================================

COMMIT;
