'use client';

import { useMemo, useState } from 'react';
import { Eye } from 'lucide-react';
import { AdminTableShell } from '@/components/admin/AdminTableShell';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { DEMO_PUZZLES_BY_ROUTE, INITIAL_ROUTES, type DemoPuzzleData } from '@/data/hanoi-data';
import { getDifficultyColor, getDifficultyLabel } from '@/lib/utils';

export default function AdminPuzzlesPage() {
  const [search, setSearch] = useState('');
  const [routeFilter, setRouteFilter] = useState('');
  const [selected, setSelected] = useState<DemoPuzzleData | null>(null);

  const allPuzzles = useMemo(() => {
    return Object.values(DEMO_PUZZLES_BY_ROUTE).flat();
  }, []);

  const filtered = useMemo(() => {
    return allPuzzles.filter((p) => {
      if (routeFilter && p.routeSlug !== routeFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.question.toLowerCase().includes(q) ||
          p.locationName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allPuzzles, routeFilter, search]);

  return (
    <>
      <AdminTableShell
        title="Quản lý câu đố"
        subtitle="Danh sách nhiệm vụ và gợi ý giải mã theo hành trình"
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Tìm câu hỏi, địa danh..."
        extraControls={
          <select
            value={routeFilter}
            onChange={(e) => setRouteFilter(e.target.value)}
            className="px-3 py-2.5 rounded-lg border border-gray-200 text-sm bg-white"
          >
            <option value="">Tất cả hành trình</option>
            {INITIAL_ROUTES.map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.name}
              </option>
            ))}
          </select>
        }
        columns={['Nhiệm vụ', 'Hành trình', 'Địa danh', 'Độ khó', 'Điểm', 'Gợi ý']}
        isEmpty={filtered.length === 0}
        emptyMessage="Không tìm thấy câu đố nào"
      >
        {filtered.map((p) => {
          const route = INITIAL_ROUTES.find((r) => r.slug === p.routeSlug);
          return (
            <tr key={p.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-charcoal-600 max-w-xs truncate">
                {p.title}
              </td>
              <td className="px-4 py-3 text-xs text-charcoal-500">
                {route?.name || p.routeSlug}
              </td>
              <td className="px-4 py-3 text-xs text-charcoal-500">{p.locationName}</td>
              <td className="px-4 py-3">
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${getDifficultyColor(
                    p.difficulty
                  )}`}
                >
                  {getDifficultyLabel(p.difficulty)}
                </span>
              </td>
              <td className="px-4 py-3 font-semibold text-golden-700">{p.points}</td>
              <td className="px-4 py-3 text-xs text-charcoal-500">
                {p.hints.length} cấp độ
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-gray-100 hover:bg-gray-200 text-xs font-medium"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Chi tiết
                </button>
              </td>
            </tr>
          );
        })}
      </AdminTableShell>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || 'Chi tiết câu đố'}
      >
        {selected && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-2">
              <Badge variant="golden" size="sm">{selected.locationName}</Badge>
              <Badge variant="info" size="sm">{selected.points} điểm</Badge>
            </div>
            <p className="font-medium text-charcoal-700">{selected.question}</p>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              <strong>Đáp án chuẩn hóa chấp nhận:</strong>{' '}
              {selected.acceptedAnswers.join(' | ')}
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-charcoal-600 text-xs uppercase">
                Gợi ý ({selected.hints.length} cấp)
              </p>
              {selected.hints.map((h) => (
                <div key={h.level} className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs">
                  <strong>Cấp {h.level + 1} (-{h.pointsDeducted}đ):</strong> {h.text}
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
