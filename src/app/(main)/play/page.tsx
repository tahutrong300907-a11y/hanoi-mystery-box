'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  KeyRound,
  Loader2,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Lock,
  Trophy,
  MapPin,
  Printer,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { activationCodeSchema, type ActivationCodeData } from '@/lib/validations';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PageBanner } from '@/components/layout/PageBanner';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/hooks/use-auth';
import { GAME_RULES } from '@/constants';
import { cn } from '@/lib/utils';
import {
  getLocalGameSessions,
  saveLocalGameSession,
  type StoredGameSession,
} from '@/lib/local-store';
import {
  activateStaticGame,
  getStaticGameHint,
  submitStaticGameAnswer,
} from '@/lib/static-game-client';

const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';

type GamePhase = 'activate' | 'playing' | 'completed';

interface ActivePuzzle {
  id: string;
  order_index: number;
  title: string;
  description: string;
  location_name?: string;
  location_slug?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  points: number;
  total_puzzles: number;
  puzzle_index: number;
  hints_meta?: { level: number; points_deducted: number }[];
}

interface PuzzleOverview {
  id: string;
  order_index: number;
  title: string;
  location_name?: string;
  points: number;
}

const QUICK_DEMO_CODES = [
  { code: 'HMB-DEMO-2024', label: 'Di sản Ngàn Năm (Demo)' },
  { code: 'HMB-PHOCO-2025', label: 'Hành trình Phố Cổ' },
  { code: 'HMB-BIAN-2025', label: 'Hà Nội Bí Ẩn' },
];

function PlayPageContent() {
  const searchParams = useSearchParams();
  const codeParam = searchParams.get('code') || '';
  const { user, profile } = useAuth();
  const { addToast } = useToast();

  const [phase, setPhase] = useState<GamePhase>('activate');
  const [isValidating, setIsValidating] = useState(false);
  const [isSubmittingAnswer, setIsSubmittingAnswer] = useState(false);
  const [loadingHintLevel, setLoadingHintLevel] = useState<number | null>(null);
  const [codeError, setCodeError] = useState('');

  const [sessionId, setSessionId] = useState('');
  const [activeCode, setActiveCode] = useState('');
  const [routeName, setRouteName] = useState('');
  const [routeSlug, setRouteSlug] = useState('');
  const [maxScore, setMaxScore] = useState(370);
  const [puzzlesOverview, setPuzzlesOverview] = useState<PuzzleOverview[]>([]);
  const [currentPuzzle, setCurrentPuzzle] = useState<ActivePuzzle | null>(null);

  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'incorrect';
    message: string;
  } | null>(null);
  const [unlockedHints, setUnlockedHints] = useState<
    Record<number, { text: string; deduction: number }>
  >({});
  const [attemptsRemaining, setAttemptsRemaining] = useState<number>(GAME_RULES.maxAttempts);
  const [completedIndices, setCompletedIndices] = useState<Set<number>>(new Set());
  const [recentSessions, setRecentSessions] = useState<StoredGameSession[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ActivationCodeData>({
    resolver: zodResolver(activationCodeSchema),
    defaultValues: { code: codeParam },
  });

  useEffect(() => {
    if (codeParam) {
      setValue('code', codeParam.toUpperCase());
    }
  }, [codeParam, setValue]);

  useEffect(() => {
    document.title = 'Trò chơi giải mã Hà Nội | Hanoi Mystery Box';
    setRecentSessions(getLocalGameSessions());
  }, []);

  const persistSession = (updates: Partial<StoredGameSession>) => {
    if (!sessionId) return;
    const existing = getLocalGameSessions().find((s) => s.id === sessionId);
    const next: StoredGameSession = {
      id: sessionId,
      code: activeCode,
      routeSlug: routeSlug || 'di-san-ngan-nam',
      routeName: routeName || 'Hành trình Hà Nội',
      userEmail: user?.email || null,
      playerName: profile?.full_name || user?.email || 'Nhà thám hiểm Hà Nội',
      status: 'active',
      currentPuzzleIndex: currentPuzzle?.puzzle_index || 0,
      totalPuzzles: currentPuzzle?.total_puzzles || puzzlesOverview.length || 3,
      score,
      maxScore,
      completedPuzzleIds: existing?.completedPuzzleIds || [],
      hintsUsedByPuzzle: existing?.hintsUsedByPuzzle || {},
      attemptsByPuzzle: existing?.attemptsByPuzzle || {},
      startedAt: existing?.startedAt || new Date().toISOString(),
      completedAt: null,
      ...updates,
    };
    saveLocalGameSession(next);
    setRecentSessions(getLocalGameSessions());
  };

  const activateCode = async (codeValue: string) => {
    setIsValidating(true);
    setCodeError('');

    try {
      const normalizedCode = codeValue.trim().toUpperCase();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let data: any;
      let isOk = false;

      if (IS_STATIC_EXPORT) {
        const localRes = activateStaticGame(normalizedCode);
        isOk = localRes.ok;
        data = localRes.data;
      } else {
        try {
          const res = await fetch('/api/game/activate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: normalizedCode }),
          });
          const isJson = res.headers.get('content-type')?.includes('application/json');
          if (isJson) {
            isOk = res.ok;
            data = await res.json();
          } else {
            const localRes = activateStaticGame(normalizedCode);
            isOk = localRes.ok;
            data = localRes.data;
          }
        } catch {
          const localRes = activateStaticGame(normalizedCode);
          isOk = localRes.ok;
          data = localRes.data;
        }
      }

      if (!isOk || !data?.success) {
        setCodeError(data?.error || 'Không thể kích hoạt mã này.');
        return;
      }

      const sid = data.session.id;
      const rName = data.session.route_name || 'Hành trình Hà Nội';
      const rSlug = data.session.route_slug || 'di-san-ngan-nam';
      const mScore = data.session.max_score || 300;
      const overview: PuzzleOverview[] = data.puzzles_overview || [];
      const first: ActivePuzzle | null = data.first_puzzle;

      setSessionId(sid);
      setActiveCode(data.session.code || codeValue.toUpperCase());
      setRouteName(rName);
      setRouteSlug(rSlug);
      setMaxScore(mScore);
      setPuzzlesOverview(overview);
      setCurrentPuzzle(first);
      setScore(data.session.total_score || 0);
      setCompletedIndices(new Set());
      setUnlockedHints({});
      setAttemptsRemaining(GAME_RULES.maxAttempts);
      setAnswer('');
      setFeedback(null);
      setPhase('playing');

      saveLocalGameSession({
        id: sid,
        code: data.session.code || codeValue.toUpperCase(),
        routeSlug: rSlug,
        routeName: rName,
        userEmail: user?.email || null,
        playerName: profile?.full_name || user?.email || 'Nhà thám hiểm Hà Nội',
        status: 'active',
        currentPuzzleIndex: first?.puzzle_index || 0,
        totalPuzzles: first?.total_puzzles || overview.length || 3,
        score: data.session.total_score || 0,
        maxScore: mScore,
        completedPuzzleIds: [],
        hintsUsedByPuzzle: {},
        attemptsByPuzzle: {},
        startedAt: new Date().toISOString(),
        completedAt: null,
      });

      addToast({
        variant: 'success',
        title: 'Kích hoạt thành công!',
        description: data.message || `Chào mừng đến với ${rName}`,
      });
    } catch {
      setCodeError('Không thể kết nối máy chủ. Vui lòng thử lại.');
    } finally {
      setIsValidating(false);
    }
  };

  const onActivate = async (data: ActivationCodeData) => {
    await activateCode(data.code);
  };

  const submitAnswer = async () => {
    if (!answer.trim() || !currentPuzzle || isSubmittingAnswer) return;
    setIsSubmittingAnswer(true);
    setFeedback(null);

    try {
      const hintDeduction = Object.values(unlockedHints).reduce(
        (sum, h) => sum + h.deduction,
        0
      );

      const payload = {
        session_id: sessionId,
        puzzle_id: currentPuzzle.id,
        answer: answer.trim(),
        hint_deduction: hintDeduction,
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let data: any;
      let isOk = false;

      if (IS_STATIC_EXPORT) {
        const localRes = submitStaticGameAnswer(payload);
        isOk = localRes.ok;
        data = localRes.data;
      } else {
        try {
          const res = await fetch('/api/game/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const isJson = res.headers.get('content-type')?.includes('application/json');
          if (isJson) {
            isOk = res.ok;
            data = await res.json();
          } else {
            const localRes = submitStaticGameAnswer(payload);
            isOk = localRes.ok;
            data = localRes.data;
          }
        } catch {
          const localRes = submitStaticGameAnswer(payload);
          isOk = localRes.ok;
          data = localRes.data;
        }
      }

      if (!isOk) {
        setFeedback({
          type: 'incorrect',
          message: data?.error || 'Không thể nộp đáp án.',
        });
        if (typeof data?.attempts_remaining === 'number') {
          setAttemptsRemaining(data.attempts_remaining);
        }
        return;
      }

      if (!data.correct) {
        setFeedback({
          type: 'incorrect',
          message: data.message || 'Chưa đúng. Hãy thử lại hoặc sử dụng gợi ý.',
        });
        if (typeof data.attempts_remaining === 'number') {
          setAttemptsRemaining(data.attempts_remaining);
        }
        return;
      }

      // Correct answer!
      const newScore =
        typeof data.total_score === 'number'
          ? data.total_score
          : score + (data.points_earned || 0);
      setScore(newScore);
      const nextCompleted = new Set([...completedIndices, currentPuzzle.puzzle_index]);
      setCompletedIndices(nextCompleted);
      setFeedback({
        type: 'correct',
        message: data.is_completed
          ? 'Chính xác! Bạn đã hoàn thành nhiệm vụ cuối cùng!'
          : `Chính xác! +${data.points_earned || 0} điểm. Đang mở nhiệm vụ tiếp theo...`,
      });

      const existing = getLocalGameSessions().find((s) => s.id === sessionId);
      const completedIds = Array.from(
        new Set([...(existing?.completedPuzzleIds || []), currentPuzzle.id])
      );

      if (data.is_completed || !data.next_puzzle) {
        persistSession({
          status: 'completed',
          score: newScore,
          currentPuzzleIndex: currentPuzzle.total_puzzles,
          completedPuzzleIds: completedIds,
          completedAt: new Date().toISOString(),
        });
        setTimeout(() => {
          setPhase('completed');
        }, 1400);
      } else {
        const nextP: ActivePuzzle = data.next_puzzle;
        persistSession({
          status: 'active',
          score: newScore,
          currentPuzzleIndex: nextP.puzzle_index,
          completedPuzzleIds: completedIds,
        });
        setTimeout(() => {
          setCurrentPuzzle(nextP);
          setAnswer('');
          setFeedback(null);
          setUnlockedHints({});
          setAttemptsRemaining(GAME_RULES.maxAttempts);
        }, 1400);
      }
    } catch {
      setFeedback({
        type: 'incorrect',
        message: 'Lỗi kết nối máy chủ. Vui lòng thử lại.',
      });
    } finally {
      setIsSubmittingAnswer(false);
    }
  };

  const requestHint = async (level: number) => {
    if (!currentPuzzle || unlockedHints[level] || loadingHintLevel !== null) return;
    setLoadingHintLevel(level);
    try {
      const payload = {
        session_id: sessionId,
        puzzle_id: currentPuzzle.id,
        hint_level: level,
      };
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let data: any;
      let isOk = false;

      if (IS_STATIC_EXPORT) {
        const localRes = getStaticGameHint(payload);
        isOk = localRes.ok;
        data = localRes.data;
      } else {
        try {
          const res = await fetch('/api/game/hint', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const isJson = res.headers.get('content-type')?.includes('application/json');
          if (isJson) {
            isOk = res.ok;
            data = await res.json();
          } else {
            const localRes = getStaticGameHint(payload);
            isOk = localRes.ok;
            data = localRes.data;
          }
        } catch {
          const localRes = getStaticGameHint(payload);
          isOk = localRes.ok;
          data = localRes.data;
        }
      }

      if (!isOk) {
        addToast({
          variant: 'error',
          title: 'Không thể lấy gợi ý',
          description: data?.error || 'Gợi ý chưa khả dụng.',
        });
        return;
      }

      setUnlockedHints((prev) => ({
        ...prev,
        [level]: {
          text: data.hint_text,
          deduction: data.points_deducted ?? 0,
        },
      }));
    } catch {
      addToast({
        variant: 'error',
        title: 'Lỗi kết nối',
        description: 'Không thể tải gợi ý lúc này.',
      });
    } finally {
      setLoadingHintLevel(null);
    }
  };

  const resetToActivate = () => {
    setPhase('activate');
    setSessionId('');
    setCurrentPuzzle(null);
    setAnswer('');
    setFeedback(null);
    setUnlockedHints({});
  };

  if (phase === 'activate') {
    return (
      <div className="pt-16 lg:pt-20 min-h-screen bg-cream-50">
        <PageBanner
          compact
          eyebrow="Giải mã trực tuyến"
          title="Trò chơi giải mã Hà Nội"
          subtitle="Nhập mã kích hoạt trên thẻ trong hộp Mystery Box hoặc chọn mã trải nghiệm để bắt đầu hành trình"
          breadcrumbs={[
            { label: 'Trang chủ', href: '/' },
            { label: 'Chơi ngay' },
          ]}
          backgroundImage="/images/mystery-box.jpg"
        />

        <div className="mx-auto max-w-xl px-4 py-12">
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-cream-200 shadow-sm">
            <div className="text-center mb-6">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-deep-red-50 mb-4 border border-deep-red-100">
                <KeyRound className="h-8 w-8 text-deep-red-500" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-charcoal-600">
                Nhập mã kích hoạt
              </h2>
            </div>

            <form onSubmit={handleSubmit(onActivate)} className="space-y-4">
            <div>
              <input
                {...register('code')}
                type="text"
                placeholder="VD: HMB-DEMO-2024"
                className="w-full px-4 py-4 rounded-xl border border-cream-300 bg-white text-center text-lg font-mono font-bold tracking-widest text-charcoal-600 uppercase placeholder:text-charcoal-200 placeholder:font-normal placeholder:tracking-normal focus:outline-none focus:ring-2 focus:ring-deep-red-200 focus:border-deep-red-400"
              />
              {errors.code && (
                <p className="mt-2 text-sm text-red-500">{errors.code.message}</p>
              )}
              {codeError && (
                <p className="mt-2 text-sm text-red-500">{codeError}</p>
              )}
            </div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={isValidating}
            >
              {isValidating ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin mr-2" /> Đang xác thực...
                </>
              ) : (
                'Kích hoạt hành trình'
              )}
            </Button>
          </form>

          {/* Quick-try Demo Codes */}
          <div className="mt-8 p-5 rounded-2xl bg-amber-50 border border-amber-200">
            <div className="flex items-center gap-2 text-amber-800 font-semibold text-sm mb-3">
              <Sparkles className="h-4 w-4 text-golden-500" />
              Mã trải nghiệm nhanh (chọn để điền & chơi thử):
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK_DEMO_CODES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => {
                    setValue('code', item.code);
                    activateCode(item.code);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-medium text-charcoal-600 hover:border-deep-red-400 hover:text-deep-red-600 transition-colors"
                >
                  <span className="font-mono font-bold text-deep-red-600">{item.code}</span>
                  <span className="ml-1.5 text-charcoal-400">· {item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {recentSessions.length > 0 && (
            <div className="mt-6 p-5 rounded-2xl bg-white border border-cream-200">
              <h2 className="font-heading font-bold text-charcoal-600 text-sm mb-3">
                Phiên chơi gần đây trên trình duyệt
              </h2>
              <div className="space-y-2">
                {recentSessions.slice(0, 3).map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-cream-50 border border-cream-200 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-charcoal-600">{s.routeName}</p>
                      <p className="text-charcoal-400">
                        Mã: <span className="font-mono">{s.code}</span> · {s.score}/{s.maxScore} điểm
                      </p>
                    </div>
                    <Badge variant={s.status === 'completed' ? 'success' : 'warning'} size="sm">
                      {s.status === 'completed' ? 'Hoàn thành' : 'Đang chơi'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link
              href="/how-to-play"
              className="text-deep-red-500 text-sm font-medium hover:underline"
            >
              Chưa biết cách chơi? Xem hướng dẫn →
            </Link>
          </div>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'completed') {
    const playerName = profile?.full_name || user?.email || 'Nhà Thám Hiểm Hà Nội';
    const completedDate = new Date().toLocaleDateString('vi-VN');

    return (
      <div className="pt-20 lg:pt-24 min-h-screen bg-gradient-to-br from-cream-50 to-golden-50">
        <div className="mx-auto max-w-2xl px-4 py-14 text-center">
          <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-golden-100 mb-6 shadow-md">
            <Trophy className="h-14 w-14 text-golden-500" />
          </div>
          <h1 className="font-heading text-4xl font-bold text-charcoal-600">
            Chúc mừng bạn!
          </h1>
          <p className="mt-3 text-charcoal-400 text-lg">
            Bạn đã giải mã thành công hành trình <strong>{routeName}</strong>
          </p>

          {/* Printable Certificate Card */}
          <div className="mt-8 p-8 rounded-2xl bg-white border-4 border-double border-golden-400 shadow-xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-golden-600">
              Hanoi Mystery Box · Chứng Nhận Hoàn Thành
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-deep-red-600">
              {playerName}
            </h2>
            <p className="mt-2 text-sm text-charcoal-500">
              Đã xuất sắc chinh phục hành trình <strong>{routeName}</strong> (Mã: {activeCode})
            </p>

            <div className="mt-6 py-4 px-6 rounded-xl bg-cream-50 border border-cream-200 inline-block">
              <p className="text-xs text-charcoal-400 uppercase tracking-widest">
                Tổng điểm đạt được
              </p>
              <p className="mt-1 font-heading text-5xl font-bold text-golden-600">
                {score}
                <span className="text-xl text-charcoal-400 font-normal"> / {maxScore}</span>
              </p>
            </div>

            <p className="mt-5 text-xs text-charcoal-400">
              Ngày hoàn thành: {completedDate}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 justify-center no-print">
            <Button
              variant="golden"
              size="lg"
              iconLeft={<Printer className="h-5 w-5" />}
              onClick={() => window.print()}
            >
              In / Lưu chứng nhận
            </Button>
            <Link href="/reviews">
              <Button variant="primary" size="lg">
                Đánh giá trải nghiệm
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              iconLeft={<RotateCcw className="h-4 w-4" />}
              onClick={resetToActivate}
            >
              Chơi hành trình khác
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentPuzzle) return null;

  const totalPuzzles = currentPuzzle.total_puzzles || puzzlesOverview.length || 3;
  const hintsMeta = currentPuzzle.hints_meta || [
    { level: 0, points_deducted: 15 },
    { level: 1, points_deducted: 25 },
    { level: 2, points_deducted: 40 },
  ];

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-cream-50">
      <div className="mx-auto max-w-2xl px-4 py-10">
        {/* Route header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-golden-600">
              {routeName} · <span className="font-mono">{activeCode}</span>
            </p>
            <h1 className="font-heading text-2xl font-bold text-charcoal-600">
              Giải mã thử thách
            </h1>
          </div>
          <button
            type="button"
            onClick={resetToActivate}
            className="text-xs text-charcoal-400 hover:text-deep-red-500 underline"
          >
            Đổi mã khác
          </button>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-charcoal-500 mb-2">
            <span>
              Nhiệm vụ <strong>{currentPuzzle.puzzle_index + 1}</strong> / {totalPuzzles}
            </span>
            <span>
              Điểm hiện tại: <strong className="text-deep-red-600">{score}</strong>
            </span>
          </div>
          <div className="h-3 bg-cream-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-deep-red-500 to-golden-500 rounded-full transition-all duration-500"
              style={{ width: `${(completedIndices.size / totalPuzzles) * 100}%` }}
            />
          </div>
        </div>

        {/* Mission step indicators */}
        <div className="flex gap-2 mb-8 overflow-x-auto scrollbar-hide pb-2">
          {Array.from({ length: totalPuzzles }, (_, index) => {
            const isDone = completedIndices.has(index);
            const isCurrent = index === currentPuzzle.puzzle_index;
            return (
              <div
                key={index}
                className={cn(
                  'flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold border-2 transition-all',
                  isDone
                    ? 'bg-green-100 border-green-300 text-green-600'
                    : isCurrent
                    ? 'bg-deep-red-500 border-deep-red-500 text-white shadow-md'
                    : 'bg-cream-100 border-cream-300 text-charcoal-300'
                )}
              >
                {isDone ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : isCurrent ? (
                  index + 1
                ) : (
                  <Lock className="h-4 w-4" />
                )}
              </div>
            );
          })}
        </div>

        {/* Current puzzle card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-cream-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <Badge
              variant={
                currentPuzzle.difficulty === 'hard'
                  ? 'danger'
                  : currentPuzzle.difficulty === 'medium'
                  ? 'warning'
                  : 'success'
              }
              size="sm"
            >
              {currentPuzzle.difficulty === 'hard'
                ? 'Khó'
                : currentPuzzle.difficulty === 'medium'
                ? 'Trung bình'
                : 'Dễ'}
            </Badge>
            <span className="text-sm font-semibold text-golden-600">
              +{currentPuzzle.points} điểm
            </span>
          </div>

          {currentPuzzle.location_name && (
            <div className="flex items-center gap-1.5 text-xs text-deep-red-500 font-medium mb-2">
              <MapPin className="h-3.5 w-3.5" />
              {currentPuzzle.location_slug ? (
                <Link
                  href={`/explore/${currentPuzzle.location_slug}`}
                  className="hover:underline"
                >
                  Địa danh: {currentPuzzle.location_name}
                </Link>
              ) : (
                <span>Địa danh: {currentPuzzle.location_name}</span>
              )}
            </div>
          )}

          <p className="text-xs text-charcoal-400 mb-1">{currentPuzzle.title}</p>
          <h2 className="font-heading text-xl font-bold text-charcoal-600 mb-6 leading-snug">
            {currentPuzzle.description}
          </h2>

          <div className="space-y-4">
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Nhập đáp án của bạn (có dấu hoặc không dấu)..."
              disabled={feedback?.type === 'correct' || isSubmittingAnswer}
              className="w-full px-4 py-3.5 rounded-xl border border-cream-300 bg-cream-50 text-charcoal-600 placeholder:text-charcoal-300 focus:outline-none focus:ring-2 focus:ring-deep-red-200 disabled:opacity-50"
              onKeyDown={(e) => e.key === 'Enter' && submitAnswer()}
            />

            {feedback && (
              <div
                className={cn(
                  'p-4 rounded-xl flex items-center gap-3 animate-slide-up',
                  feedback.type === 'correct'
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-red-50 border border-red-200'
                )}
              >
                {feedback.type === 'correct' ? (
                  <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-500 shrink-0" />
                )}
                <span
                  className={cn(
                    'text-sm font-medium',
                    feedback.type === 'correct' ? 'text-green-700' : 'text-red-700'
                  )}
                >
                  {feedback.message}
                </span>
              </div>
            )}

            <Button
              variant="primary"
              size="lg"
              onClick={submitAnswer}
              disabled={!answer.trim() || feedback?.type === 'correct' || isSubmittingAnswer}
              fullWidth
            >
              {isSubmittingAnswer ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" /> Đang kiểm tra đáp án...
                </>
              ) : (
                'Gửi đáp án'
              )}
            </Button>

            <p className="text-xs text-charcoal-400 text-center">
              Lần thử còn lại: <strong>{attemptsRemaining}/{GAME_RULES.maxAttempts}</strong> · Xác thực bảo mật trên máy chủ
            </p>
          </div>
        </div>

        {/* Hints */}
        <div className="mt-6 p-6 rounded-2xl bg-white border border-cream-200">
          <h3 className="font-heading font-bold text-charcoal-600 flex items-center gap-2 mb-4">
            <Lightbulb className="h-5 w-5 text-golden-500" />
            Hệ thống gợi ý (3 cấp độ)
          </h3>
          <div className="space-y-3">
            {hintsMeta.map((hint) => {
              const revealed = unlockedHints[hint.level];
              return (
                <div key={hint.level} className="flex items-start gap-3">
                  {revealed ? (
                    <div className="p-3.5 rounded-xl bg-golden-50 border border-golden-200 flex-1">
                      <p className="text-xs font-semibold text-golden-700 mb-1">
                        Gợi ý cấp {hint.level + 1} (-{revealed.deduction} điểm)
                      </p>
                      <p className="text-sm text-charcoal-600">{revealed.text}</p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => requestHint(hint.level)}
                      disabled={feedback?.type === 'correct' || loadingHintLevel !== null}
                      className="flex-1 p-3.5 rounded-xl border border-cream-300 text-left hover:bg-cream-50 hover:border-golden-300 transition-colors disabled:opacity-50 flex items-center justify-between"
                    >
                      <span className="text-sm font-medium text-charcoal-600">
                        {loadingHintLevel === hint.level
                          ? 'Đang mở gợi ý...'
                          : `Mở gợi ý cấp ${hint.level + 1}`}
                      </span>
                      <span className="text-xs text-golden-700 bg-golden-50 px-2 py-0.5 rounded">
                        -{hint.points_deducted} điểm
                      </span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PlayPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-28 min-h-screen bg-cream-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-deep-red-500" />
        </div>
      }
    >
      <PlayPageContent />
    </Suspense>
  );
}
