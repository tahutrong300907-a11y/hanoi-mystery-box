import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient, isSupabaseAdminConfigured } from '@/lib/supabase-server';
import { DEMO_PUZZLES_BY_ROUTE } from '@/data/hanoi-data';

function findDemoPuzzleById(puzzleId: string) {
  for (const list of Object.values(DEMO_PUZZLES_BY_ROUTE)) {
    const found = list.find((p) => p.id === puzzleId);
    if (found) return found;
  }
  return null;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { session_id, puzzle_id, hint_level } = body;

    if (!session_id || !puzzle_id || hint_level === undefined) {
      return NextResponse.json(
        { error: 'Thiếu thông tin yêu cầu gợi ý' },
        { status: 400 }
      );
    }

    if (typeof session_id === 'string' && session_id.startsWith('demo-')) {
      const demoPuzzle = findDemoPuzzleById(puzzle_id);
      const hint = demoPuzzle?.hints.find((h) => h.level === Number(hint_level));

      if (!hint) {
        return NextResponse.json(
          { error: 'Không có gợi ý cho cấp độ này' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        hint_text: hint.text,
        points_deducted: hint.pointsDeducted,
        hint_level: hint.level,
      });
    }

    if (!isSupabaseAdminConfigured()) {
      return NextResponse.json({ error: 'Phiên chơi không hợp lệ' }, { status: 400 });
    }

    const supabase = createAdminClient();

    const { data: session, error: sessionError } = await supabase
      .from('game_sessions')
      .select('id, status, total_score, route_id')
      .eq('id', session_id)
      .single();

    if (sessionError || !session || session.status !== 'active') {
      return NextResponse.json({ error: 'Phiên chơi không hợp lệ' }, { status: 400 });
    }

    const { data: existingHint } = await supabase
      .from('puzzle_attempts')
      .select('id')
      .eq('session_id', session_id)
      .eq('puzzle_id', puzzle_id)
      .eq('hint_level_used', hint_level)
      .maybeSingle();

    const { data: hint, error: hintError } = await supabase
      .from('puzzle_hints')
      .select('id, hint_text, points_deducted, hint_order')
      .eq('puzzle_id', puzzle_id)
      .eq('hint_order', hint_level)
      .single();

    if (hintError || !hint) {
      return NextResponse.json(
        { error: 'Không có gợi ý cho cấp độ này' },
        { status: 404 }
      );
    }

    if (!existingHint) {
      const newScore = Math.max(0, session.total_score - hint.points_deducted);
      await supabase
        .from('game_sessions')
        .update({ total_score: newScore })
        .eq('id', session_id);

      await supabase.from('puzzle_attempts').insert({
        session_id,
        puzzle_id,
        hint_level_used: hint_level,
        points_earned: -hint.points_deducted,
        is_correct: false,
        submitted_answer: `[GỢI Ý CẤP ${Number(hint_level) + 1}]`,
      });
    }

    return NextResponse.json({
      success: true,
      hint_text: hint.hint_text,
      points_deducted: existingHint ? 0 : hint.points_deducted,
      hint_level,
    });
  } catch (error) {
    console.error('Hint API error:', error);
    return NextResponse.json({ error: 'Lỗi máy chủ' }, { status: 500 });
  }
}
