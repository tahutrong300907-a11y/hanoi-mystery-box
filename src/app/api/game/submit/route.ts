import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { createAdminClient, isSupabaseAdminConfigured } from '@/lib/supabase-server';
import { gameSubmitSchema } from '@/lib/validations';
import { GAME_RULES } from '@/constants';
import { DEMO_PUZZLES_BY_ROUTE, normalizeVietnameseAnswer } from '@/data/hanoi-data';

const submitRateLimit = new Map<string, { count: number; resetAt: number }>();
const demoFailedAttempts = new Map<string, number>();

function checkSubmitRateLimit(sessionId: string): boolean {
  const now = Date.now();
  const windowMs = GAME_RULES.rateLimit.windowSeconds * 1000;
  const maxSubmissions = GAME_RULES.rateLimit.maxSubmissions;

  const entry = submitRateLimit.get(sessionId);
  if (!entry || entry.resetAt < now) {
    submitRateLimit.set(sessionId, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxSubmissions) return false;
  entry.count++;
  return true;
}

function hashAnswer(answer: string): string {
  const normalized = normalizeVietnameseAnswer(answer);
  return crypto.createHash('sha256').update(normalized).digest('hex');
}

function findDemoPuzzleContext(puzzleId: string) {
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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = gameSubmitSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Dữ liệu không hợp lệ' },
        { status: 400 }
      );
    }

    const { session_id, puzzle_id, answer } = parsed.data;

    if (!checkSubmitRateLimit(session_id)) {
      return NextResponse.json(
        { error: 'Bạn đã thử quá nhiều lần. Vui lòng đợi 1 phút trước khi thử tiếp.' },
        { status: 429 }
      );
    }

    // Demo session mode (server-side answer verification, never sends answers to client)
    if (session_id.startsWith('demo-')) {
      const ctx = findDemoPuzzleContext(puzzle_id);
      if (!ctx) {
        return NextResponse.json({ error: 'Câu đố không tồn tại' }, { status: 404 });
      }

      const attemptKey = `${session_id}:${puzzle_id}`;
      const prevFails = demoFailedAttempts.get(attemptKey) || 0;
      if (prevFails >= GAME_RULES.maxAttempts) {
        return NextResponse.json(
          {
            error: `Bạn đã dùng hết ${GAME_RULES.maxAttempts} lần thử. Hãy mở gợi ý để tiếp tục.`,
            attempts_remaining: 0,
          },
          { status: 400 }
        );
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
        demoFailedAttempts.set(attemptKey, nextFails);
        const remaining = Math.max(0, GAME_RULES.maxAttempts - nextFails);
        return NextResponse.json({
          correct: false,
          points_earned: 0,
          attempts_remaining: remaining,
          message:
            remaining > 0
              ? `Chưa chính xác. Bạn còn ${remaining} lần thử.`
              : 'Bạn đã dùng hết lượt thử cho câu này. Hãy xem gợi ý!',
        });
      }

      const hintDeduction = Math.max(0, Number(body.hint_deduction) || 0);
      const earned = Math.max(0, ctx.puzzle.points - hintDeduction);

      return NextResponse.json({
        correct: true,
        points_earned: earned,
        message: 'Chính xác! Tuyệt vời!',
        is_completed: !ctx.nextPuzzle,
        next_puzzle: ctx.nextPuzzle
          ? {
              id: ctx.nextPuzzle.id,
              order_index: ctx.nextPuzzle.orderIndex,
              title: ctx.nextPuzzle.title,
              description: ctx.nextPuzzle.question,
              location_name: ctx.nextPuzzle.locationName,
              location_slug: ctx.nextPuzzle.locationSlug,
              difficulty: ctx.nextPuzzle.difficulty,
              points: ctx.nextPuzzle.points,
              total_puzzles: ctx.totalPuzzles,
              puzzle_index: ctx.nextPuzzle.orderIndex,
              hints_meta: ctx.nextPuzzle.hints.map((h) => ({
                level: h.level,
                points_deducted: h.pointsDeducted,
              })),
            }
          : null,
      });
    }

    if (!isSupabaseAdminConfigured()) {
      return NextResponse.json({ error: 'Phiên chơi không tồn tại' }, { status: 404 });
    }

    const supabase = createAdminClient();

    const { data: session, error: sessionError } = await supabase
      .from('game_sessions')
      .select('id, status, current_puzzle_index, total_score, route_id')
      .eq('id', session_id)
      .single();

    if (sessionError || !session) {
      return NextResponse.json({ error: 'Phiên chơi không tồn tại' }, { status: 404 });
    }
    if (session.status !== 'active') {
      return NextResponse.json(
        { error: 'Phiên chơi đã kết thúc hoặc bị tạm dừng' },
        { status: 400 }
      );
    }

    const { data: puzzle, error: puzzleError } = await supabase
      .from('puzzles')
      .select('id, answer_hash, points, order_index')
      .eq('id', puzzle_id)
      .eq('route_id', session.route_id)
      .single();

    if (puzzleError || !puzzle) {
      return NextResponse.json({ error: 'Câu đố không tồn tại' }, { status: 404 });
    }

    if (puzzle.order_index !== session.current_puzzle_index) {
      return NextResponse.json(
        { error: 'Bạn chưa hoàn thành nhiệm vụ trước đó.' },
        { status: 400 }
      );
    }

    const { count: failedAttempts } = await supabase
      .from('puzzle_attempts')
      .select('id', { count: 'exact' })
      .eq('session_id', session_id)
      .eq('puzzle_id', puzzle_id)
      .eq('is_correct', false)
      .is('hint_level_used', null);

    const maxAttempts = GAME_RULES.maxAttempts;
    if ((failedAttempts || 0) >= maxAttempts) {
      return NextResponse.json(
        {
          error: `Bạn đã thử ${maxAttempts} lần không thành công. Hãy dùng gợi ý.`,
          attempts_remaining: 0,
        },
        { status: 400 }
      );
    }

    const submittedHash = hashAnswer(answer);
    const isCorrect = submittedHash === puzzle.answer_hash;

    await supabase.from('puzzle_attempts').insert({
      session_id,
      puzzle_id,
      submitted_answer: answer.trim(),
      is_correct: isCorrect,
      points_earned: isCorrect ? puzzle.points : 0,
    });

    if (isCorrect) {
      const newScore = session.total_score + puzzle.points;
      const newIndex = session.current_puzzle_index + 1;

      const { data: next } = await supabase
        .from('puzzles')
        .select('id, title, description, location_id, points, order_index, locations(name, slug)')
        .eq('route_id', session.route_id)
        .eq('order_index', newIndex)
        .eq('is_active', true)
        .maybeSingle();

      if (next) {
        await supabase
          .from('game_sessions')
          .update({ current_puzzle_index: newIndex, total_score: newScore })
          .eq('id', session_id);
      } else {
        await supabase
          .from('game_sessions')
          .update({
            current_puzzle_index: newIndex,
            total_score: newScore,
            status: 'completed',
            completed_at: new Date().toISOString(),
          })
          .eq('id', session_id);
      }

      return NextResponse.json({
        correct: true,
        points_earned: puzzle.points,
        total_score: newScore,
        message: 'Chính xác! Tuyệt vời!',
        next_puzzle: next || null,
        is_completed: !next,
      });
    }

    return NextResponse.json({
      correct: false,
      points_earned: 0,
      message: 'Chưa đúng. Hãy thử lại!',
      attempts_remaining: Math.max(0, maxAttempts - ((failedAttempts || 0) + 1)),
    });
  } catch (error) {
    console.error('Submit API error:', error);
    return NextResponse.json({ error: 'Lỗi máy chủ' }, { status: 500 });
  }
}
