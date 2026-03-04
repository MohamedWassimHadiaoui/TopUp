import { NextRequest, NextResponse } from 'next/server';
import { getOrder, updateOrderStatus } from '@/lib/orders';
import { OrderStatus } from '@/types';
import { getSessionFromCookies } from '@/lib/auth';

interface Props {
    params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, { params }: Props) {
    const { id } = await params;
    const order = await getOrder(id);

    if (!order) {
        return NextResponse.json({ error: 'Commande introuvable.' }, { status: 404 });
    }

    // Auth check: only order owner or admin can view
    const session = await getSessionFromCookies();
    const authHeader = req.headers.get('authorization');
    const adminPassword = process.env.ADMIN_PASSWORD || 'changeme';
    const isLegacyAdmin = authHeader === `Bearer ${adminPassword}`;
    const isAdmin = isLegacyAdmin || (session?.role === 'admin');
    const isOwner = session?.userId && order.userId === session.userId;

    if (!isAdmin && !isOwner) {
        return NextResponse.json({ error: 'Non autorisé.' }, { status: 401 });
    }

    return NextResponse.json(order);
}

export async function PATCH(req: NextRequest, { params }: Props) {
    const { id } = await params;

    // Check JWT cookie auth
    const session = await getSessionFromCookies();

    // Also support legacy Bearer token
    const authHeader = req.headers.get('authorization');
    const adminPassword = process.env.ADMIN_PASSWORD || 'changeme';
    const isLegacyAdmin = authHeader === `Bearer ${adminPassword}`;

    if (!isLegacyAdmin && session?.role !== 'admin') {
        return NextResponse.json({ error: 'Non autorisé.' }, { status: 401 });
    }

    const body = await req.json();
    const { status } = body as { status: OrderStatus };

    if (!['PENDING_PAYMENT', 'PAID', 'DELIVERED', 'CANCELLED'].includes(status)) {
        return NextResponse.json({ error: 'Statut invalide.' }, { status: 400 });
    }

    const order = await updateOrderStatus(id, status);
    if (!order) {
        return NextResponse.json({ error: 'Commande introuvable.' }, { status: 404 });
    }

    return NextResponse.json(order);
}
