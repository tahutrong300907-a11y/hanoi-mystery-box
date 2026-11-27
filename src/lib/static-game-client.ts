'use client';

import { GAME_RULES } from '@/constants';
import {
  DEMO_PUZZLES_BY_ROUTE,
  INITIAL_ACTIVATION_CODES,
  INITIAL_ROUTES,
  normalizeVietnameseAnswer,
  type DemoPuzzleData,
} from '@/data/hanoi-data';
import { getLocalCodes, saveLocalCodes } from '@/lib/local-store';
import { activationCodeSchema, gameSubmitSchema } from '@/lib/validations';

const staticFailedAttempts = new Map<string, number>();

function toClientPuzzle(p: DemoPuzzleData, totalPuzzles: number) {
  return {
    id: p.id,
    order_index: p.orderIndex,
    title: p.title,
    description: p.question,
    location_name: p.locationName,
    location_slug: p.locationSlug,
    difficulty: p.difficulty,
    points: p.points,
    total_puzzles: totalPuzzles,
    puzzle_index: p.orderIndex,
    hints_meta: p.hints.map((h) => ({
      level: h.level,
      points_deducted: h.pointsDeducted,
    })),
  };
}

function findPuzzleContext(puzzleId: string) {
  for (const list of Object.values(DEMO_PUZZLES_BY_ROUTE)) {
    const idx = list.findIndex((p) => p.id === puzzleId);
    if (idx >= 0) {
      return {
        puzzle: list[idx],
        nextPuzzle: list[idx + 1] ?? null,
        totalPuzzles: list.length,
      };
    }
  }
  return null;
}

export function activateStaticGame(rawCode: string) {
  const parsed = activationCodeSchema.safeParse({ code: rawCode });
  if (!parsed.success) {
    return {
      ok: false,
      data: {
        success: false,
        error: parsed.error.issues[0]?.message || 'Mã kích hoạt không hợp lệ',
      },
    };
  }

  const code = parsed.data.code.toUpperCase();
  const localCodes = getLocalCodes();
  const allCodes = localCodes.length > 0 ? localCodes : INITIAL_ACTIVATION_CODES;
  const codeRecord = allCodes.find((c) => c.code.toUpperCase() === code);

  if (!codeRecord) {
    return {
      ok: false,
      data: {
        success: false,
        error:
          'Mã kích hoạt không tồn tại. Hãy thử các mã trải nghiệm: HMB-DEMO-2024, HMB-PHOCO-2025 hoặc HMB-BIAN-2025.',
      },
    };
  }

  if (!codeRecord.isActive) {
    return {
      ok: false,
      data: { success: false, error: 'Mã kích hoạt này đã bị vô hiệu hóa.' },
    };
  }

  if (codeRecord.expiresAt && new Date(codeRecord.expiresAt) < new Date()) {
    return {
      ok: false,
      data: { success: false, error: 'Mã kích hoạt đã hết hạn sử dụng.' },
    };
  }

  if (codeRecord.currentUses >= codeRecord.maxUses) {
    return {
      ok: false,
      data: { success: false, error: 'Mã kích hoạt đã được sử dụng đủ số lần tối đa.' },
    };
  }

  const updatedCodes = allCodes.map((c) =>
    c.id === codeRecord.id ? { ...c, currentUses: c.currentUses + 1 } : c
  );
  saveLocalCodes(updatedCodes);

  const routeInfo = INITIAL_ROUTES.find((r) => r.slug === codeRecord.routeSlug);
  const puzzles =
    DEMO_PUZZLES_BY_ROUTE[codeRecord.routeSlug] ||
    DEMO_PUZZLES_BY_ROUTE['di-san-ngan-nam'] ||
    [];
  const maxScore = puzzles.reduce((s, p) => s + p.points, 0);
  const randomSuffix = Math.random().toString(36).slice(2, 10);
  const sessionId = `demo-${codeRecord.routeSlug}-${randomSuffix}`;

  return {
    ok: true,
    data: {
      success: true,
      demo: true,
      session: {
        id: sessionId,
        code,
        route_slug: codeRecord.routeSlug,
        route_name: routeInfo?.name || codeRecord.routeName,
        max_score: maxScore,
        total_score: 0,
        total_puzzles: puzzles.length,
        started_at: new Date().toISOString(),
      },
      puzzles_overview: puzzles.map((p) => ({
        id: p.id,
        order_index: p.orderIndex,
        title: p.title,
        location_name: p.locationName,
        points: p.points,
      })),
      first_puzzle: puzzles[0] ? toClientPuzzle(puzzles[0], puzzles.length) : null,
      message: `Đã kích hoạt hành trình "${routeInfo?.name || codeRecord.routeName}"!`,
    },
  };
}

export function submitStaticGameAnswer(payload: {
  session_id: string;
  puzzle_id: string;
  answer: string;
  hint_deduction?: number;
}) {
  const parsed = gameSubmitSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      data: { error: parsed.error.issues[0]?.message || 'Dữ liệu không hợp lệ' },
    };
  }

  const { session_id, puzzle_id, answer } = parsed.data;
  const ctx = findPuzzleContext(puzzle_id);
  if (!ctx) {
    return { ok: false, data: { error: 'Câu đố không tồn tại' } };
  }

  const attemptKey = `${session_id}:${puzzle_id}`;
  const prevFails = staticFailedAttempts.get(attemptKey) || 0;
  if (prevFails >= GAME_RULES.maxAttempts) {
    return {
      ok: false,
      data: {
        error: `Bạn đã dùng hết ${GAME_RULES.maxAttempts} lần thử. Hãy mở gợi ý để tiếp tục.`,
        attempts_remaining: 0,
      },
    };
  }

  const normalizedAnswer = normalizeVietnameseAnswer(answer);
  const isCorrect = ctx.puzzle.acceptedAnswers.some((accepted) => {
    const normalAccepted = normalizeVietnameseAnswer(accepted);
    return (
      normalizedAnswer === normalAccepted ||
      (normalAccepted.length >= 4 && normalizedAnswer.includes(normalAccepted))
    );
  });

  if (!isCorrect) {
    const nextFails = prevFails + 1;
    staticFailedAttempts.set(attemptKey, nextFails);
    const remaining = Math.max(0, GAME_RULES.maxAttempts - nextFails);
    return {
      ok: true,
      data: {
        correct: false,
        points_earned: 0,
        attempts_remaining: remaining,
        message:
          remaining > 0
            ? `Chưa chính xác. Bạn còn ${remaining} lần thử.`
            : 'Bạn đã dùng hết lượt thử cho câu này. Hãy xem gợi ý!',
      },
    };
  }

  const hintDeduction = Math.max(0, Number(payload.hint_deduction) || 0);
  const earned = Math.max(0, ctx.puzzle.points - hintDeduction);

  return {
    ok: true,
    data: {
      correct: true,
      points_earned: earned,
      message: 'Chính xác! Tuyệt vời!',
      is_completed: !ctx.nextPuzzle,
      next_puzzle: ctx.nextPuzzle
        ? toClientPuzzle(ctx.nextPuzzle, ctx.totalPuzzles)
        : null,
    },
  };
}

export function getStaticGameHint(payload: {
  session_id: string;
  puzzle_id: string;
  hint_level: number;
}) {
  const ctx = findPuzzleContext(payload.puzzle_id);
  const hint = ctx?.puzzle.hints.find((h) => h.level === Number(payload.hint_level));

  if (!hint) {
    return {
      ok: false,
      data: { error: 'Không có gợi ý cho cấp độ này' },
    };
  }

  return {
    ok: true,
    data: {
      success: true,
      hint_text: hint.text,
      points_deducted: hint.pointsDeducted,
      hint_level: hint.level,
    },
  };
}
