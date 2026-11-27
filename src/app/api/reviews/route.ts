import { NextRequest, NextResponse } from 'next/server';
import {
  createAdminClient,
  createServerSupabaseClient,
  isSupabaseAdminConfigured,
} from '@/lib/supabase-server';
import { reviewFormSchema } from '@/lib/validations';

export async function GET(request: NextRequest) {
  try {
    if (!isSupabaseAdminConfigured()) {
      return NextResponse.json({ reviews: [], total: 0, demo: true });
    }

    const supabase = createAdminClient();
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '20', 10)));
    const offset = (page - 1) * limit;

    const { data: reviews, error, count } = await supabase
      .from('reviews')
      .select('*, profiles(full_name, avatar_url)', { count: 'exact' })
      .eq('is_approved', true)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      if (error.code === '42P01') {
        return NextResponse.json({ reviews: [], total: 0, demo: true });
      }
      throw error;
    }

    return NextResponse.json({ reviews: reviews || [], total: count || 0 });
  } catch (error) {
    console.error('Reviews GET error:', error);
    return NextResponse.json({ error: 'Lỗi máy chủ' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = reviewFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Dữ liệu đánh giá không hợp lệ', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { rating, title, content, reviewer_name, reviewer_email, route_name } = parsed.data;

    if (!isSupabaseAdminConfigured()) {
      return NextResponse.json({
        success: true,
        demo: true,
        review: {
          id: `rev-${Date.now()}`,
          name: reviewer_name,
          rating,
          title: title || undefined,
          content,
          date: new Date().toISOString().split('T')[0],
          route: route_name || 'Hành trình Phố Cổ',
          isSample: false,
          isApproved: true,
          helpfulCount: 0,
        },
        message: 'Cảm ơn bạn! Đánh giá đã được đăng tải.',
      });
    }

    const supabase = createAdminClient();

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
    if (!userId) {
      const authHeader = request.headers.get('authorization');
      if (authHeader?.startsWith('Bearer ')) {
        const token = authHeader.slice(7);
        const {
          data: { user },
        } = await supabase.auth.getUser(token);
        userId = user?.id ?? null;
      }
    }

    const { error } = await supabase.from('reviews').insert({
      user_id: userId,
      rating,
      title: title || null,
      content,
      reviewer_name,
      reviewer_email: reviewer_email || null,
      is_approved: false,
    });

    if (error) {
      console.error('Review insert error:', error);
      if (error.code === '42P01') {
        return NextResponse.json({
          success: true,
          demo: true,
          message: 'Cảm ơn bạn! Đánh giá đã được ghi nhận.',
        });
      }
      return NextResponse.json({ error: 'Không thể gửi đánh giá' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: 'Đánh giá của bạn đã được gửi và đang chờ phê duyệt.',
    });
  } catch (error) {
    console.error('Reviews POST error:', error);
    return NextResponse.json({ error: 'Lỗi máy chủ' }, { status: 500 });
  }
}
