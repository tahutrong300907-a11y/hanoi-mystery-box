'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Gamepad2, AlertCircle, ChevronLeft, Trophy, ArrowRight, Printer } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { formatDateTime } from '@/lib/utils';
import { getLocalGameSessions, type StoredGameSession } from '@/lib/local-store';

export default function AccountHistoryPage() {
  const { user, profile, isLoading } = useAuth();
  const [sessions, setSessions] = useState<StoredGameSession[]>([]);
  const [certSession, setCertSession] = useState<StoredGameSession | null>(null);

  useEffect(() => {
    setSessions(getLocalGameSessions());
  }, []);

  if (isLoading) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-deep-red-500" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="pt-24 min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-14 w-14 text-charcoal-200 mx-auto mb-4" />
          <p className="text-charcoal-400">
            Vui lòng{' '}
            <Link href="/login" className="text-deep-red-500 hover:underline">
              đăng nhập
            </Link>{' '}
            để xem lịch sử.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-cream-50">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/account" className="text-charcoal-300 hover:text-charcoal-500">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <h1 className="font-heading text-2xl font-bold text-charcoal-600">
            Lịch sử chơi giải mã
          </h1>
        </div>

        {sessions.length === 0 ? (
          <div className="p-10 rounded-2xl bg-white border border-cream-200 text-center">
            <Gamepad2 className="h-14 w-14 text-charcoal-200 mx-auto mb-4" />
            <p className="font-heading text-lg font-bold text-charcoal-500">
              Chưa có lịch sử chơi
            </p>
            <p className="mt-2 text-charcoal-300 text-sm">
              Các hành trình đã tham gia và điểm số sẽ hiển thị ở đây.
            </p>
            <Link href="/play" className="inline-block mt-5">
              <span className="text-deep-red-500 text-sm font-medium hover:underline">
                Bắt đầu chơi ngay →
              </span>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {sessions.map((s) => (
              <div
                key={s.id}
                className="p-5 rounded-2xl bg-white border border-cream-200 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <h2 className="font-heading text-lg font-bold text-charcoal-600">
                      {s.routeName}
                    </h2>
                    <p className="text-xs text-charcoal-400">
                      Mã: <span className="font-mono font-semibold">{s.code}</span> · Bắt đầu:{' '}
                      {formatDateTime(s.startedAt)}
                    </p>
                  </div>
                  <Badge variant={s.status === 'completed' ? 'success' : 'warning'} size="sm">
                    {s.status === 'completed' ? 'Hoàn thành' : 'Đang chơi'}
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-cream-100">
                  <div className="text-sm text-charcoal-600">
                    Điểm: <strong className="text-golden-600">{s.score}</strong> / {s.maxScore} ·
                    Tiến độ: {Math.min(s.completedPuzzleIds.length, s.totalPuzzles)}/{s.totalPuzzles}
                  </div>
                  {s.status === 'completed' ? (
                    <Button
                      variant="golden"
                      size="sm"
                      iconLeft={<Trophy className="h-4 w-4" />}
                      onClick={() => setCertSession(s)}
                    >
                      Xem chứng nhận
                    </Button>
                  ) : (
                    <Link href={`/play?code=${s.code}`}>
                      <Button
                        variant="outline"
                        size="sm"
                        iconRight={<ArrowRight className="h-4 w-4" />}
                      >
                        Chơi lại hành trình
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(certSession)}
        onClose={() => setCertSession(null)}
        title="Chứng nhận hoàn thành hành trình"
        size="md"
      >
        {certSession && (
          <div className="text-center space-y-4">
            <div className="p-6 rounded-xl border-4 border-double border-golden-400 bg-cream-50">
              <Trophy className="h-12 w-12 text-golden-500 mx-auto mb-2" />
              <p className="text-xs uppercase tracking-widest text-golden-700 font-semibold">
                Hanoi Mystery Box
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-deep-red-600">
                {profile?.full_name || certSession.playerName}
              </h3>
              <p className="mt-1 text-sm text-charcoal-500">
                Đã hoàn thành <strong>{certSession.routeName}</strong>
              </p>
              <p className="mt-4 font-heading text-4xl font-bold text-golden-600">
                {certSession.score} điểm
              </p>
              <p className="mt-2 text-xs text-charcoal-400">
                Ngày hoàn thành:{' '}
                {certSession.completedAt
                  ? formatDateTime(certSession.completedAt)
                  : formatDateTime(certSession.startedAt)}
              </p>
            </div>
            <Button
              variant="primary"
              iconLeft={<Printer className="h-4 w-4" />}
              onClick={() => window.print()}
            >
              In chứng nhận
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
