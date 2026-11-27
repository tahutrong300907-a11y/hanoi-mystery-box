'use client';

import { useEffect, useMemo, useState } from 'react';
import { AdminTableShell } from '@/components/admin/AdminTableShell';
import { Badge } from '@/components/ui/Badge';
import { formatDateTime } from '@/lib/utils';
import { getLocalGameSessions, type StoredGameSession } from '@/lib/local-store';

export default function AdminPlayersPage() {
  const [sessions, setSessions] = useState<StoredGameSession[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setSessions(getLocalGameSessions());
  }, []);

  const filtered = useMemo(() => {
    if (!search) return sessions;
    const q = search.toLowerCase();
    return sessions.filter(
      (s) =>
        s.playerName.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.routeName.toLowerCase().includes(q)
    );
  }, [sessions, search]);

  return (
    <AdminTableShell
      title="Người chơi & Phiên chơi"
      subtitle="Theo dõi tiến độ giải mã của người tham gia"
      searchQuery={search}
      onSearchChange={setSearch}
      columns={['Người chơi', 'Mã kích hoạt', 'Hành trình', 'Điểm', 'Tiến độ', 'Trạng thái', 'Bắt đầu']}
      hasActionColumn={false}
      isEmpty={filtered.length === 0}
      emptyMessage="Chưa có phiên chơi nào. Hãy thử chơi tại trang /play."
    >
      {filtered.map((s) => (
        <tr key={s.id} className="hover:bg-gray-50">
          <td className="px-4 py-3 font-medium text-charcoal-600">{s.playerName}</td>
          <td className="px-4 py-3 font-mono text-xs text-deep-red-600">{s.code}</td>
          <td className="px-4 py-3 text-charcoal-500">{s.routeName}</td>
          <td className="px-4 py-3 font-semibold text-golden-700">
            {s.score} / {s.maxScore}
          </td>
          <td className="px-4 py-3 text-xs text-charcoal-500">
            {Math.min(s.completedPuzzleIds.length, s.totalPuzzles)} / {s.totalPuzzles}
          </td>
          <td className="px-4 py-3">
            <Badge variant={s.status === 'completed' ? 'success' : 'warning'} size="sm">
              {s.status === 'completed' ? 'Hoàn thành' : 'Đang chơi'}
            </Badge>
          </td>
          <td className="px-4 py-3 text-xs text-gray-500">
            {formatDateTime(s.startedAt)}
          </td>
        </tr>
      ))}
    </AdminTableShell>
  );
}
