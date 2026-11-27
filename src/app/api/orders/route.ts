import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import {
  createAdminClient,
  createServerSupabaseClient,
  isSupabaseAdminConfigured,
} from '@/lib/supabase-server';
import { checkoutFormSchema } from '@/lib/validations';
import { SHIPPING_FEE } from '@/constants';
import { INITIAL_PRODUCTS } from '@/data/hanoi-data';

interface IncomingOrderItem {
  product_id: string;
  product_name?: string;
  name?: string;
  quantity: number;
  unit_price?: number;
  price?: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const parsed = checkoutFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Dữ liệu đặt hàng không hợp lệ', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const rawItems: IncomingOrderItem[] = Array.isArray(body.items) ? body.items : [];
    if (rawItems.length === 0) {
      return NextResponse.json({ error: 'Giỏ hàng trống' }, { status: 400 });
    }

    const {
      customer_name,
      customer_phone,
      customer_email,
      shipping_address,
      shipping_district,
      shipping_city,
      payment_method,
      note,
    } = parsed.data;

    const normalizedItems = rawItems.map((item) => {
      const catalogProduct = INITIAL_PRODUCTS.find((p) => p.id === item.product_id);
      const quantity = Math.max(1, Math.min(99, Number(item.quantity) || 1));
      const unitPrice =
        catalogProduct?.price ?? Math.max(0, Number(item.unit_price ?? item.price) || 0);
      const productName =
        catalogProduct?.name || item.product_name || item.name || 'Hanoi Mystery Box';
      return {
        product_id: item.product_id,
        product_name: productName,
        quantity,
        unit_price: unitPrice,
        subtotal: unitPrice * quantity,
      };
    });

    const subtotal = normalizedItems.reduce((sum, item) => sum + item.subtotal, 0);
    const shippingFee =
      shipping_city === 'Hà Nội' ? SHIPPING_FEE.hanoi : SHIPPING_FEE.other;
    const totalAmount = subtotal + shippingFee;

    const orderCode =
      typeof body.order_code === 'string' && body.order_code.startsWith('HMB-')
        ? body.order_code
        : `HMB-${Date.now().toString(36).toUpperCase()}-${crypto
            .randomBytes(2)
            .toString('hex')
            .toUpperCase()}`;

    const fullShippingAddress = [shipping_address, shipping_district, shipping_city]
      .filter(Boolean)
      .join(', ');

    if (!isSupabaseAdminConfigured()) {
      return NextResponse.json({
        success: true,
        demo: true,
        order_code: orderCode,
        subtotal,
        shipping_fee: shippingFee,
        total_amount: totalAmount,
        items: normalizedItems,
        message: 'Đơn hàng đã được ghi nhận thành công!',
      });
    }

    const supabase = createAdminClient();

    // Determine authenticated user from cookie session or bearer token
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

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        order_code: orderCode,
        user_id: userId,
        customer_name,
        customer_email,
        customer_phone,
        shipping_address: fullShippingAddress,
        payment_method,
        notes: note || null,
        subtotal,
        shipping_fee: shippingFee,
        total_amount: totalAmount,
        status: 'pending',
        payment_status: 'pending',
      })
      .select()
      .single();

    if (orderError) {
      console.error('Order insert error:', orderError);
      if (orderError.code === '42P01') {
        return NextResponse.json({
          success: true,
          demo: true,
          order_code: orderCode,
          subtotal,
          shipping_fee: shippingFee,
          total_amount: totalAmount,
          items: normalizedItems,
          message: '(Demo) Đơn hàng đã được ghi nhận.',
        });
      }
      return NextResponse.json(
        { error: 'Không thể tạo đơn hàng. Vui lòng thử lại.' },
        { status: 500 }
      );
    }

    const orderItemsPayload = normalizedItems.map((item) => ({
      order_id: order.id,
      product_id: item.product_id || null,
      product_name: item.product_name,
      quantity: item.quantity,
      unit_price: item.unit_price,
      subtotal: item.subtotal,
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItemsPayload);

    if (itemsError) {
      console.error('Order items insert error:', itemsError);
    }

    return NextResponse.json({
      success: true,
      order_code: orderCode,
      order_id: order.id,
      subtotal,
      shipping_fee: shippingFee,
      total_amount: totalAmount,
      items: normalizedItems,
    });
  } catch (error) {
    console.error('Orders API error:', error);
    return NextResponse.json(
      { error: 'Lỗi máy chủ. Vui lòng thử lại sau.' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const orderCode = searchParams.get('code');

    if (!orderCode) {
      return NextResponse.json({ error: 'Thiếu mã đơn hàng' }, { status: 400 });
    }

    if (!isSupabaseAdminConfigured()) {
      return NextResponse.json({ error: 'Không tìm thấy đơn hàng trên máy chủ', demo: true }, { status: 404 });
    }

    const supabase = createAdminClient();
    const { data: order, error } = await supabase
      .from('orders')
      .select('*, order_items (*)')
      .eq('order_code', orderCode)
      .single();

    if (error || !order) {
      return NextResponse.json({ error: 'Không tìm thấy đơn hàng' }, { status: 404 });
    }

    return NextResponse.json({ order });
  } catch (error) {
    console.error('Get order error:', error);
    return NextResponse.json({ error: 'Lỗi máy chủ' }, { status: 500 });
  }
}
