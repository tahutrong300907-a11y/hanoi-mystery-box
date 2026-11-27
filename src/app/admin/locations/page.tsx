'use client';

import { useEffect, useMemo, useState } from 'react';
import { Edit2, Trash2, Star } from 'lucide-react';
import { AdminTableShell } from '@/components/admin/AdminTableShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { LOCATION_CATEGORIES } from '@/constants';
import { INITIAL_LANDMARKS, type LandmarkRecord } from '@/data/hanoi-data';
import { getLocalLocations, saveLocalLocations } from '@/lib/local-store';
import { assetUrl } from '@/lib/utils';

export default function AdminLocationsPage() {
  const [locations, setLocations] = useState<LandmarkRecord[]>(INITIAL_LANDMARKS);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<LandmarkRecord | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { addToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    slug: '',
    categorySlug: LOCATION_CATEGORIES[0].slug,
    district: 'Hoàn Kiếm',
    address: '',
    shortDesc: '',
    description: '',
    latitude: 21.0285,
    longitude: 105.8542,
    is_featured: true,
    is_verified: true,
  });

  useEffect(() => {
    setLocations(getLocalLocations());
  }, []);

  const filtered = useMemo(() => {
    if (!search) return locations;
    const q = search.toLowerCase();
    return locations.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.address.toLowerCase().includes(q) ||
        (l.district || '').toLowerCase().includes(q)
    );
  }, [locations, search]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      name: '',
      slug: '',
      categorySlug: LOCATION_CATEGORIES[0].slug,
      district: 'Hoàn Kiếm',
      address: '',
      shortDesc: '',
      description: '',
      latitude: 21.0285,
      longitude: 105.8542,
      is_featured: true,
      is_verified: true,
    });
    setModalOpen(true);
  };

  const openEdit = (l: LandmarkRecord) => {
    setEditing(l);
    setForm({
      name: l.name,
      slug: l.slug,
      categorySlug: l.categorySlug,
      district: l.district || 'Hoàn Kiếm',
      address: l.address,
      shortDesc: l.shortDesc,
      description: l.description,
      latitude: l.latitude,
      longitude: l.longitude,
      is_featured: l.is_featured,
      is_verified: l.is_verified,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const cat = LOCATION_CATEGORIES.find((c) => c.slug === form.categorySlug);
    const slug =
      form.slug.trim() ||
      form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    let next: LandmarkRecord[];
    if (editing) {
      next = locations.map((l) =>
        l.id === editing.id
          ? {
              ...l,
              ...form,
              slug,
              categoryName: cat?.name || l.categoryName,
              updated_at: new Date().toISOString(),
            }
          : l
      );
    } else {
      const created: LandmarkRecord = {
        ...INITIAL_LANDMARKS[0],
        id: `loc-${Date.now()}`,
        ...form,
        slug,
        categoryName: cat?.name || 'Di tích lịch sử và văn hóa',
        cover_image: assetUrl('/images/hero-hanoi.jpg'),
        gallery: [assetUrl('/images/hero-hanoi.jpg')],
        history: form.description,
        openingHours: 'Mở cửa tự do',
        admissionFee: 'Theo quy định điểm đến',
        relatedSlugs: ['ho-hoan-kiem'],
        popularity: 80,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      next = [created, ...locations];
    }

    setLocations(next);
    saveLocalLocations(next);
    setModalOpen(false);
    addToast({
      variant: 'success',
      title: editing ? 'Đã cập nhật địa danh' : 'Đã thêm địa danh mới',
    });
  };

  const handleDelete = (id: string) => {
    const next = locations.filter((l) => l.id !== id);
    setLocations(next);
    saveLocalLocations(next);
    addToast({ variant: 'info', title: 'Đã xóa địa danh' });
  };

  return (
    <>
      <AdminTableShell
        title="Quản lý địa danh"
        subtitle="Danh sách địa danh lịch sử & văn hóa Hà Nội"
        searchQuery={search}
        onSearchChange={setSearch}
        addLabel="Thêm địa danh"
        onAdd={openCreate}
        columns={['Tên địa danh', 'Danh mục', 'Quận / Địa chỉ', 'Nổi bật', 'Xác minh']}
        isEmpty={filtered.length === 0}
        emptyMessage="Chưa có địa danh nào"
      >
        {filtered.map((loc) => (
          <tr key={loc.id} className="hover:bg-gray-50">
            <td className="px-4 py-3 font-medium text-charcoal-600">{loc.name}</td>
            <td className="px-4 py-3 text-xs text-charcoal-500">{loc.categoryName}</td>
            <td className="px-4 py-3 text-xs text-charcoal-500">{loc.address}</td>
            <td className="px-4 py-3">
              {loc.is_featured ? (
                <Star className="h-4 w-4 fill-golden-500 text-golden-500" />
              ) : (
                <span className="text-xs text-gray-300">—</span>
              )}
            </td>
            <td className="px-4 py-3">
              <Badge variant={loc.is_verified ? 'success' : 'warning'} size="sm">
                {loc.is_verified ? 'Đã xác minh' : 'Chờ duyệt'}
              </Badge>
            </td>
            <td className="px-4 py-3 text-right space-x-2">
              <button
                type="button"
                onClick={() => openEdit(loc)}
                className="p-1.5 rounded hover:bg-gray-100 text-charcoal-500"
                aria-label="Sửa"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(loc.id)}
                className="p-1.5 rounded hover:bg-red-50 text-red-500"
                aria-label="Xóa"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </td>
          </tr>
        ))}
      </AdminTableShell>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Chỉnh sửa địa danh' : 'Thêm địa danh mới'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Tên địa danh *</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Danh mục</label>
              <select
                value={form.categorySlug}
                onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                {LOCATION_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Quận</label>
              <input
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Địa chỉ *</label>
              <input
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Vĩ độ (Lat)</label>
              <input
                type="number"
                step="0.0001"
                value={form.latitude}
                onChange={(e) => setForm({ ...form, latitude: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Kinh độ (Lng)</label>
              <input
                type="number"
                step="0.0001"
                value={form.longitude}
                onChange={(e) => setForm({ ...form, longitude: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Mô tả ngắn</label>
            <input
              value={form.shortDesc}
              onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Mô tả chi tiết</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div className="flex gap-4 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
              />
              Nổi bật
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_verified}
                onChange={(e) => setForm({ ...form, is_verified: e.target.checked })}
              />
              Đã xác minh
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Hủy
            </Button>
            <Button type="submit" variant="primary">
              Lưu
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
