'use client';

import { useEffect, useMemo, useState } from 'react';
import { AdminTableShell } from '@/components/admin/AdminTableShell';
import { formatPrice } from '@/lib/utils';
import { getLocalGameSessions, getLocalOrders } from '@/lib/local-store';

interface CustomerRow {
  email: string;
  name: string;
  phone: string;
  ordersCount: number;
  totalSpent: number;
  sessionsCount: number;
}

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const orders = getLocalOrders();
    const sessions = getLocalGameSessions();
    const map = new Map<string, CustomerRow>();

    map.set('demo@hanoimysterybox.vn', {
      email: 'demo@hanoimysterybox.vn',
      name: 'Người Khám Phá Hà Nội',
      phone: '0912345678',
      ordersCount: 0,
      totalSpent: 0,
      sessionsCount: 0,
    });

    for (const o of orders) {
      const key = o.customer_email.toLowerCase();
      const cur = map.get(key) || {
        email: o.customer_email,
        name: o.customer_name,
        phone: o.customer_phone,
        ordersCount: 0,
        totalSpent: 0,
        sessionsCount: 0,
      };
      cur.ordersCount += 1;
      cur.totalSpent += o.total_amount;
      map.set(key, cur);
    }

    for (const s of sessions) {
      if (!s.userEmail) continue;
      const key = s.userEmail.toLowerCase();
      const cur = map.get(key) || {
        email: s.userEmail,
        name: s.playerName,
        phone: '—',
        ordersCount: 0,
        totalSpent: 0,
        sessionsCount: 0,
      };
      cur.sessionsCount += 1;
      map.set(key, cur);
    }

    setCustomers(Array.from(map.values()));
  }, []);

  const filtered = useMemo(() => {
    if (!search) return customers;
    const q = search.toLowerCase();
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q)
    );
  }, [customers, search]);

  return (
    <AdminTableShell
      title="Khách hàng"
      subtitle="Tổng hợp người dùng và khách đặt mua Mystery Box"
      searchQuery={search}
      onSearchChange={setSearch}
      columns={['Họ tên', 'Email', 'SĐT', 'Số đơn', 'Tổng chi tiêu', 'Phiên chơi']}
      hasActionColumn={false}
      isEmpty={filtered.length === 0}
      emptyMessage="Chưa có khách hàng nào"
    >
      {filtered.map((c) => (
        <tr key={c.email} className="hover:bg-gray-50">
          <td className="px-4 py-3 font-medium text-charcoal-600">{c.name}</td>
          <td className="px-4 py-3 text-charcoal-500">{c.email}</td>
          <td className="px-4 py-3 text-charcoal-500">{c.phone}</td>
          <td className="px-4 py-3 font-semibold">{c.ordersCount}</td>
          <td className="px-4 py-3 font-semibold text-deep-red-600">
            {formatPrice(c.totalSpent)}
          </td>
          <td className="px-4 py-3">{c.sessionsCount}</td>
        </tr>
      ))}
    </AdminTableShell>
  );
}
