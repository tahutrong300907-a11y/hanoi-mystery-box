'use client';

import { useEffect, useState } from 'react';
import { Copy, Trash2, Power } from 'lucide-react';
import { AdminTableShell } from '@/components/admin/AdminTableShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import {
  INITIAL_ACTIVATION_CODES,
  INITIAL_ROUTES,
  type DemoActivationCodeRecord,
} from '@/data/hanoi-data';
import { getLocalCodes, saveLocalCodes } from '@/lib/local-store';

function randomCodeSegment() {
  return Math.random().toString(36).substring(2, 6).toUpperCase();
}

export default function AdminCodesPage() {
  const [codes, setCodes] = useState<DemoActivationCodeRecord[]>(INITIAL_ACTIVATION_CODES);
  const [modalOpen, setModalOpen] = useState(false);
  const [routeSlug, setRouteSlug] = useState(INITIAL_ROUTES[0].slug);
  const [maxUses, setMaxUses] = useState(1);
  const [customCode, setCustomCode] = useState('');
  const { addToast } = useToast();

  useEffect(() => {
    setCodes(getLocalCodes());
  }, []);

  const openCreate = () => {
    setCustomCode(`HMB-${randomCodeSegment()}-${randomCodeSegment()}`);
    setMaxUses(1);
    setModalOpen(true);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const route = INITIAL_ROUTES.find((r) => r.slug === routeSlug);
    const codeStr = (customCode.trim() || `HMB-${randomCodeSegment()}-${randomCodeSegment()}`).toUpperCase();
    const created: DemoActivationCodeRecord = {
      id: `code-${Date.now()}`,
      code: codeStr,
      routeSlug,
      routeName: route?.name || routeSlug,
      maxUses: Math.max(1, maxUses),
      currentUses: 0,
      isActive: true,
      expiresAt: null,
    };
    const next = [created, ...codes];
    setCodes(next);
    saveLocalCodes(next);
    setModalOpen(false);
    addToast({ variant: 'success', title: `Đã tạo mã ${codeStr}` });
  };

  const toggleActive = (id: string) => {
    const next = codes.map((c) =>
      c.id === id ? { ...c, isActive: !c.isActive } : c
    );
    setCodes(next);
    saveLocalCodes(next);
  };

  const handleDelete = (id: string) => {
    const next = codes.filter((c) => c.id !== id);
    setCodes(next);
    saveLocalCodes(next);
    addToast({ variant: 'info', title: 'Đã xóa mã kích hoạt' });
  };

  const copyCode = async (code: string) => {
    await navigator.clipboard.writeText(code);
    addToast({ variant: 'success', title: `Đã sao chép mã ${code}` });
  };

  return (
    <>
      <AdminTableShell
        title="Mã kích hoạt"
        subtitle="Tạo và quản lý mã kích hoạt cho các hộp Mystery Box"
        addLabel="Tạo mã mới"
        onAdd={openCreate}
        columns={['Mã kích hoạt', 'Hành trình', 'Đã dùng / Tối đa', 'Trạng thái']}
        isEmpty={codes.length === 0}
        emptyMessage="Chưa có mã kích hoạt nào"
      >
        {codes.map((c) => (
          <tr key={c.id} className="hover:bg-gray-50">
            <td className="px-4 py-3 font-mono font-bold text-deep-red-600">{c.code}</td>
            <td className="px-4 py-3 text-charcoal-600">{c.routeName}</td>
            <td className="px-4 py-3 text-charcoal-500">
              {c.currentUses} / {c.maxUses}
            </td>
            <td className="px-4 py-3">
              <Badge variant={c.isActive ? 'success' : 'secondary'} size="sm">
                {c.isActive ? 'Hoạt động' : 'Vô hiệu'}
              </Badge>
            </td>
            <td className="px-4 py-3 text-right space-x-2">
              <button
                type="button"
                onClick={() => copyCode(c.code)}
                className="p-1.5 rounded hover:bg-gray-100 text-charcoal-500"
                aria-label="Sao chép mã"
              >
                <Copy className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => toggleActive(c.id)}
                className="p-1.5 rounded hover:bg-amber-50 text-amber-600"
                aria-label="Bật/tắt mã"
              >
                <Power className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(c.id)}
                className="p-1.5 rounded hover:bg-red-50 text-red-500"
                aria-label="Xóa mã"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </td>
          </tr>
        ))}
      </AdminTableShell>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Tạo mã kích hoạt mới" size="sm">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Mã kích hoạt *</label>
            <input
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value.toUpperCase())}
              required
              className="w-full px-3 py-2 border rounded-lg text-sm font-mono uppercase"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Hành trình áp dụng</label>
            <select
              value={routeSlug}
              onChange={(e) => setRouteSlug(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            >
              {INITIAL_ROUTES.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Số lượt dùng tối đa</label>
            <input
              type="number"
              min={1}
              value={maxUses}
              onChange={(e) => setMaxUses(Number(e.target.value))}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Hủy
            </Button>
            <Button type="submit" variant="primary">
              Tạo mã
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
