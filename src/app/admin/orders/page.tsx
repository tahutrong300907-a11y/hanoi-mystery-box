'use client';

import { useEffect, useMemo, useState } from 'react';
import { Eye } from 'lucide-react';
import { AdminTableShell } from '@/components/admin/AdminTableShell';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { formatDateTime, formatPrice, getStatusLabel } from '@/lib/utils';
import {
  getLocalOrders,
  updateLocalOrderStatus,
  type StoredOrder,
} from '@/lib/local-store';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<StoredOrder | null>(null);
  const { addToast } = useToast();

  useEffect(() => {
    setOrders(getLocalOrders());
  }, []);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (statusFilter && o.status !== statusFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          o.order_code.toLowerCase().includes(q) ||
          o.customer_name.toLowerCase().includes(q) ||
          o.customer_phone.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [orders, search, statusFilter]);

  const handleStatusChange = (
    orderCode: string,
    status: StoredOrder['status'],
    paymentStatus?: StoredOrder['payment_status']
  ) => {
    const updated = updateLocalOrderStatus(orderCode, status, paymentStatus);
    setOrders(updated);
    if (selected?.order_code === orderCode) {
      setSelected(updated.find((o) => o.order_code === orderCode) || null);
    }
    addToast({
      variant: 'success',
      title: 'Đã cập nhật đơn hàng',
      description: `${orderCode} → ${getStatusLabel(status)}`,
    });
  };

  return (
    <>
      <AdminTableShell
        title="Quản lý đơn hàng"
        subtitle="Theo dõi và cập nhật trạng thái xử lý đơn hàng"
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Tìm mã đơn, tên khách, SĐT..."
        extraControls={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2.5 rounded-lg border border-gray-200 text-sm bg-white"
          >
            <option value="">Tất cả trạng thái</option>
            <option value="pending">Chờ xử lý</option>
            <option value="confirmed">Đã xác nhận</option>
            <option value="shipping">Đang giao hàng</option>
            <option value="delivered">Đã giao</option>
            <option value="cancelled">Đã hủy</option>
          </select>
        }
        columns={['Mã đơn', 'Khách hàng', 'SĐT', 'Tổng tiền', 'Trạng thái', 'Ngày đặt']}
        isEmpty={filtered.length === 0}
        emptyMessage="Chưa có đơn hàng nào. Hãy thử đặt một đơn tại trang /box → /checkout."
      >
        {filtered.map((order) => (
          <tr key={order.order_code} className="hover:bg-gray-50">
            <td className="px-4 py-3 font-mono font-semibold text-deep-red-600">
              {order.order_code}
            </td>
            <td className="px-4 py-3 text-charcoal-600">{order.customer_name}</td>
            <td className="px-4 py-3 text-charcoal-500">{order.customer_phone}</td>
            <td className="px-4 py-3 font-semibold text-charcoal-700">
              {formatPrice(order.total_amount)}
            </td>
            <td className="px-4 py-3">
              <select
                value={order.status}
                onChange={(e) =>
                  handleStatusChange(
                    order.order_code,
                    e.target.value as StoredOrder['status']
                  )
                }
                className="text-xs rounded-lg border border-gray-200 px-2 py-1 bg-white"
              >
                <option value="pending">Chờ xử lý</option>
                <option value="confirmed">Đã xác nhận</option>
                <option value="shipping">Đang giao hàng</option>
                <option value="delivered">Đã giao</option>
                <option value="cancelled">Đã hủy</option>
              </select>
            </td>
            <td className="px-4 py-3 text-xs text-gray-500">
              {formatDateTime(order.created_at)}
            </td>
            <td className="px-4 py-3 text-right">
              <button
                type="button"
                onClick={() => setSelected(order)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-gray-100 hover:bg-gray-200 text-xs font-medium text-charcoal-600"
              >
                <Eye className="h-3.5 w-3.5" />
                Xem
              </button>
            </td>
          </tr>
        ))}
      </AdminTableShell>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={`Chi tiết đơn ${selected?.order_code || ''}`}
      >
        {selected && (
          <div className="space-y-4 text-sm">
            <div className="p-4 rounded-xl bg-gray-50 space-y-1">
              <p><strong>Khách hàng:</strong> {selected.customer_name} · {selected.customer_phone}</p>
              <p><strong>Email:</strong> {selected.customer_email}</p>
              <p><strong>Địa chỉ:</strong> {selected.shipping_address}{selected.shipping_city ? `, ${selected.shipping_city}` : ''}</p>
              {selected.note && <p><strong>Ghi chú:</strong> {selected.note}</p>}
              <div className="pt-2 flex items-center gap-2">
                <Badge variant={selected.payment_status === 'paid' ? 'success' : 'warning'} size="sm">
                  {selected.payment_status === 'paid' ? 'Đã thanh toán' : 'Chưa thanh toán'}
                </Badge>
                <button
                  type="button"
                  onClick={() =>
                    handleStatusChange(
                      selected.order_code,
                      selected.status,
                      selected.payment_status === 'paid' ? 'pending' : 'paid'
                    )
                  }
                  className="text-xs text-deep-red-600 hover:underline"
                >
                  Đổi trạng thái thanh toán
                </button>
              </div>
            </div>
            <div className="space-y-2">
              {selected.items.map((i, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{i.product_name} × {i.quantity}</span>
                  <span>{formatPrice(i.subtotal)}</span>
                </div>
              ))}
              <div className="border-t pt-2 flex justify-between font-bold text-deep-red-600">
                <span>Tổng cộng</span>
                <span>{formatPrice(selected.total_amount)}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
