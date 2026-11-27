import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import {
  createAdminClient,
  createServerSupabaseClient,
  isSupabaseAdminConfigured,
} from '@/lib/supabase-server';
import { activationCodeSchema } from '@/lib/validations';
import {
  DEMO_PUZZLES_BY_ROUTE,
  INITIAL_ACTIVATION_CODES,
  INITIAL_ROUTES,
} from '@/data/hanoi-data';

function toClientPuzzle(
  p: (typeof DEMO_PUZZLES_BY_ROUTE)[string][number],
  totalPuzzles: number
) {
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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = activationCodeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Mã kích hoạt không hợp lệ' },
        { status: 400 }
      );
    }

    const code = parsed.data.code.toUpperCase();

    // Check built-in demo / sample activation codes first
    const demoCodeRecord = INITIAL_ACTIVATION_CODES.find(
      (c) => c.code.toUpperCase() === code && c.isActive
    );

    if (demoCodeRecord) {
      const routeInfo = INITIAL_ROUTES.find((r) => r.slug === demoCodeRecord.routeSlug);
      const puzzles = DEMO_PUZZLES_BY_ROUTE[demoCodeRecord.routeSlug] || [];
      const maxScore = puzzles.reduce((s, p) => s + p.points, 0);
      const sessionId = `demo-${demoCodeRecord.routeSlug}-${crypto
        .randomBytes(4)
        .toString('hex')}`;

      return NextResponse.json({
        success: true,
        demo: true,
        session: {
          id: sessionId,
          code,
          route_slug: demoCodeRecord.routeSlug,
          route_name: routeInfo?.name || demoCodeRecord.routeName,
          max_score: maxScore,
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
        message: `Đã kích hoạt hành trình "${routeInfo?.name || demoCodeRecord.routeName}"!`,
      });
    }

    if (!isSupabaseAdminConfigured()) {
      return NextResponse.json(
        {
          error:
            'Mã kích hoạt không tồn tại. Hãy thử các mã trải nghiệm: HMB-DEMO-2024, HMB-PHOCO-2025 hoặc HMB-BIAN-2025.',
        },
        { status: 404 }
      );
    }

    const supabase = createAdminClient();

    const { data: activationCode, error: codeError } = await supabase
      .from('activation_codes')
      .select('*, routes(*)')
      .eq('code', code)
      .single();

    if (codeError || !activationCode) {
      return NextResponse.json(
        { error: 'Mã kích hoạt không tồn tại hoặc không hợp lệ.' },
        { status: 404 }
      );
    }

    if (!activationCode.is_active) {
      return NextResponse.json(
        { error: 'Mã kích hoạt này đã bị vô hiệu hóa.' },
        { status: 400 }
      );
    }

    if (activationCode.expires_at && new Date(activationCode.expires_at) < new Date()) {
      return NextResponse.json(
        { error: 'Mã kích hoạt đã hết hạn sử dụng.' },
        { status: 400 }
      );
    }

    if (activationCode.current_uses >= activationCode.max_uses) {
      return NextResponse.json(
        { error: 'Mã kích hoạt đã được sử dụng đủ số lần tối đa.' },
        { status: 400 }
      );
    }

    let userId: string | null = null;
    try {
      const serverClient = await createServerSupabaseClient();
      const {
        data: { user },
      } = await serverClient.auth.getUser();
      userId = user?.id ?? null;
    } catch {
      // Ignore
    }

    const { data: allPuzzles } = await supabase
      .from('puzzles')
      .select('id, title, description, location_id, points, order_index, locations(name, slug)')
      .eq('route_id', activationCode.route_id)
      .eq('is_active', true)
      .order('order_index');

    const puzzleList = allPuzzles || [];

    if (userId) {
      const { data: existingSession } = await supabase
        .from('game_sessions')
        .select('id, status, current_puzzle_index, total_score, started_at')
        .eq('activation_code_id', activationCode.id)
        .eq('user_id', userId)
        .neq('status', 'abandoned')
        .maybeSingle();

      if (existingSession) {
        if (existingSession.status === 'completed') {
          return NextResponse.json(
            { error: 'Bạn đã hoàn thành hành trình với mã này rồi.' },
            { status: 400 }
          );
        }

        const currentP = puzzleList[existingSession.current_puzzle_index] || puzzleList[0];
        return NextResponse.json({
          success: true,
          resumed: true,
          session: {
            id: existingSession.id,
            code,
            route_name: activationCode.routes?.name || 'Hành trình Hà Nội',
            current_puzzle_index: existingSession.current_puzzle_index,
            total_score: existingSession.total_score,
            total_puzzles: puzzleList.length,
            max_score: puzzleList.reduce((s, p) => s + (p.points || 0), 0),
            started_at: existingSession.started_at,
          },
          puzzles_overview: puzzleList.map((p) => ({
            id: p.id,
            order_index: p.order_index,
            title: p.title,
            points: p.points,
          })),
          first_puzzle: currentP
            ? {
                id: currentP.id,
                order_index: currentP.order_index,
                title: currentP.title,
                description: currentP.description,
                points: currentP.points,
                total_puzzles: puzzleList.length,
                puzzle_index: existingSession.current_puzzle_index,
              }
            : null,
          message: 'Tiếp tục phiên chơi của bạn.',
        });
      }
    }

    const { data: session, error: sessionError } = await supabase
      .from('game_sessions')
      .insert({
        user_id: userId,
        activation_code_id: activationCode.id,
        route_id: activationCode.route_id,
        status: 'active',
        current_puzzle_index: 0,
        total_score: 0,
        started_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (sessionError || !session) {
      console.error('Session create error:', sessionError);
      return NextResponse.json(
        { error: 'Không thể tạo phiên chơi. Vui lòng thử lại.' },
        { status: 500 }
      );
    }

    await supabase
      .from('activation_codes')
      .update({ current_uses: activationCode.current_uses + 1 })
      .eq('id', activationCode.id);

    const firstPuzzle = puzzleList[0];

    return NextResponse.json({
      success: true,
      session: {
        id: session.id,
        code,
        route_name: activationCode.routes?.name || 'Hành trình Hà Nội',
        total_puzzles: puzzleList.length,
        max_score: puzzleList.reduce((s, p) => s + (p.points || 0), 0),
        started_at: session.started_at,
      },
      puzzles_overview: puzzleList.map((p) => ({
        id: p.id,
        order_index: p.order_index,
        title: p.title,
        points: p.points,
      })),
      first_puzzle: firstPuzzle
        ? {
            id: firstPuzzle.id,
            order_index: firstPuzzle.order_index,
            title: firstPuzzle.title,
            description: firstPuzzle.description,
            points: firstPuzzle.points,
            total_puzzles: puzzleList.length,
            puzzle_index: 0,
          }
        : null,
    });
  } catch (error) {
    console.error('Activate API error:', error);
    return NextResponse.json({ error: 'Lỗi máy chủ' }, { status: 500 });
  }
}
