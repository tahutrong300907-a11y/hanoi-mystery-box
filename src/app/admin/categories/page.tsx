'use client';

import { useEffect, useState } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { AdminTableShell } from '@/components/admin/AdminTableShell';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import {
  getLocalCategories,
  saveLocalCategories,
  type AdminCategoryRecord,
} from '@/lib/local-store';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<AdminCategoryRecord[]>([]);
  const [editing, setEditing] = useState<AdminCategoryRecord | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', slug: '', icon: 'Landmark', order: 1 });
  const { addToast } = useToast();

  useEffect(() => {
    setCategories(getLocalCategories());
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ name: '', slug: '', icon: 'Landmark', order: categories.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (cat: AdminCategoryRecord) => {
    setEditing(cat);
    setForm({ name: cat.name, slug: cat.slug, icon: cat.icon, order: cat.order });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const slug =
      form.slug.trim() ||
      form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const next = editing
      ? categories.map((c) => (c.id === editing.id ? { ...c, ...form, slug } : c))
      : [...categories, { id: `cat-${Date.now()}`, ...form, slug }];

    setCategories(next);
    saveLocalCategories(next);
    setModalOpen(false);
    addToast({ variant: 'success', title: 'Đã lưu danh mục' });
  };

  const handleDelete = (id: string) => {
    const next = categories.filter((c) => c.id !== id);
    setCategories(next);
    saveLocalCategories(next);
    addToast({ variant: 'info', title: 'Đã xóa danh mục' });
  };

  return (
    <>
      <AdminTableShell
        title="Danh mục địa danh"
        subtitle="Phân loại các địa điểm văn hóa và lịch sử Hà Nội"
        addLabel="Thêm danh mục"
        onAdd={openCreate}
        columns={['Tên danh mục', 'Slug', 'Icon', 'Thứ tự']}
        isEmpty={categories.length === 0}
        emptyMessage="Chưa có danh mục nào"
      >
        {categories.map((c) => (
          <tr key={c.id} className="hover:bg-gray-50">
            <td className="px-4 py-3 font-medium text-charcoal-600">{c.name}</td>
            <td className="px-4 py-3 font-mono text-xs text-gray-500">{c.slug}</td>
            <td className="px-4 py-3 text-xs text-gray-500">{c.icon}</td>
            <td className="px-4 py-3 text-xs text-gray-500">{c.order}</td>
            <td className="px-4 py-3 text-right space-x-2">
              <button
                type="button"
                onClick={() => openEdit(c)}
                className="p-1.5 rounded hover:bg-gray-100 text-charcoal-500"
                aria-label="Sửa"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(c.id)}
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
        title={editing ? 'Chỉnh sửa danh mục' : 'Thêm danh mục'}
        size="sm"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Tên danh mục *</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Slug</label>
            <input
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="tu-dong-neu-bo-trong"
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Icon</label>
              <input
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Thứ tự</label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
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
