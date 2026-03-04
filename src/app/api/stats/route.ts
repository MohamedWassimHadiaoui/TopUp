import { NextResponse } from 'next/server';
import { listOrders } from '@/lib/orders';
import { getSessionFromCookies } from '@/lib/auth';

export async function GET(request: Request) {
    // Check JWT cookie first
    const session = await getSessionFromCookies();

    // Also support legacy Bearer token
    const authHeader = request.headers.get('Authorization');
    const token = authHeader?.replace('Bearer ', '');
    const adminPw = process.env.ADMIN_PASSWORD || 'changeme';
    const isLegacyAdmin = token === adminPw;

    if (!isLegacyAdmin && session?.role !== 'admin') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const orders = await listOrders();

    const totalOrders = orders.length;
    const totalRevenue = orders
        .filter((o) => o.status !== 'CANCELLED')
        .reduce((sum, o) => sum + o.priceTND, 0);
    const pendingCount = orders.filter((o) => o.status === 'PENDING_PAYMENT').length;
    const paidCount = orders.filter((o) => o.status === 'PAID').length;
    const deliveredCount = orders.filter((o) => o.status === 'DELIVERED').length;
    const cancelledCount = orders.filter((o) => o.status === 'CANCELLED').length;

    const recentOrders = [...orders]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5);

    // Daily revenue for last 7 days
    const dailyRevenue: { date: string; total: number }[] = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        const dayTotal = orders
            .filter((o) => o.status !== 'CANCELLED' && o.createdAt.startsWith(dateStr))
            .reduce((sum, o) => sum + o.priceTND, 0);
        dailyRevenue.push({ date: dateStr, total: dayTotal });
    }

    return NextResponse.json({
        totalOrders,
        totalRevenue,
        pendingCount,
        paidCount,
        deliveredCount,
        cancelledCount,
        recentOrders,
        dailyRevenue,
    });
}
