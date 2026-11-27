'use client';

import { useEffect, useMemo, useState } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { AdminTableShell } from '@/components/admin/AdminTableShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { formatPrice } from '@/lib/utils';
import { INITIAL_PRODUCTS, type ProductEdition } from '@/data/hanoi-data';
import { getLocalProducts, saveLocalProducts } from '@/lib/local-store';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<ProductEdition[]>(INITIAL_PRODUCTS);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<ProductEdition | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { addToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    slug: '',
    price: 350000,
    compare_price: 420000,
    stock_quantity: 20,
    short_description: '',
    description: '',
    is_active: true,
  });

  useEffect(() => {
    setProducts(getLocalProducts());
  }, []);

  const filtered = useMemo(() => {
    if (!search) return products;
    const q = search.toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, search]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      name: '',
      slug: '',
      price: 350000,
      compare_price: 420000,
      stock_quantity: 25,
      short_description: '',
      description: '',
      is_active: true,
    });
    setModalOpen(true);
  };

  const openEdit = (p: ProductEdition) => {
    setEditing(p);
    setForm({
      name: p.name,
      slug: p.slug,
      price: p.price || 0,
      compare_price: p.compare_price || 0,
      stock_quantity: p.stock_quantity || 0,
      short_description: p.short_description || '',
      description: p.description,
      is_active: p.is_active,
    });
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

    let next: ProductEdition[];
    if (editing) {
      next = products.map((p) =>
        p.id === editing.id
          ? {
              ...p,
              ...form,
              slug,
              updated_at: new Date().toISOString(),
            }
          : p
      );
    } else {
      const created: ProductEdition = {
        ...INITIAL_PRODUCTS[0],
        id: `prod-${Date.now()}`,
        ...form,
        slug,
        badgeText: 'Phiên bản mới',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      next = [created, ...products];
    }

    setProducts(next);
    saveLocalProducts(next);
    setModalOpen(false);
    addToast({
      variant: 'success',
      title: editing ? 'Đã cập nhật sản phẩm' : 'Đã thêm sản phẩm mới',
    });
  };

  const handleDelete = (id: string) => {
    const next = products.filter((p) => p.id !== id);
    setProducts(next);
    saveLocalProducts(next);
    addToast({ variant: 'info', title: 'Đã xóa sản phẩm' });
  };

  return (
    <>
      <AdminTableShell
        title="Quản lý sản phẩm"
        subtitle="Quản lý các phiên bản hộp Mystery Box"
        searchQuery={search}
        onSearchChange={setSearch}
        addLabel="Thêm sản phẩm"
        onAdd={openCreate}
        columns={['Tên sản phẩm', 'Giá bán', 'Tồn kho', 'Trạng thái']}
        isEmpty={filtered.length === 0}
        emptyMessage="Chưa có sản phẩm nào"
      >
        {filtered.map((p) => (
          <tr key={p.id} className="hover:bg-gray-50">
            <td className="px-4 py-3 font-medium text-charcoal-600">{p.name}</td>
            <td className="px-4 py-3 font-semibold text-deep-red-600">
              {p.price ? formatPrice(p.price) : '—'}
            </td>
            <td className="px-4 py-3 text-charcoal-500">{p.stock_quantity ?? 0}</td>
            <td className="px-4 py-3">
              <Badge variant={p.is_active ? 'success' : 'secondary'} size="sm">
                {p.is_active ? 'Đang bán' : 'Tạm ẩn'}
              </Badge>
            </td>
            <td className="px-4 py-3 text-right space-x-2">
              <button
                type="button"
                onClick={() => openEdit(p)}
                className="p-1.5 rounded hover:bg-gray-100 text-charcoal-500"
                aria-label="Sửa"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(p.id)}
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
        title={editing ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Tên sản phẩm *</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Giá (VNĐ)</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Giá gốc</label>
              <input
                type="number"
                value={form.compare_price}
                onChange={(e) =>
                  setForm({ ...form, compare_price: Number(e.target.value) })
                }
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Tồn kho</label>
              <input
                type="number"
                value={form.stock_quantity}
                onChange={(e) =>
                  setForm({ ...form, stock_quantity: Number(e.target.value) })
                }
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Mô tả ngắn</label>
            <input
              value={form.short_description}
              onChange={(e) =>
                setForm({ ...form, short_description: e.target.value })
              }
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
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
            />
            Hiển thị mở bán trên trang sản phẩm
          </label>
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
