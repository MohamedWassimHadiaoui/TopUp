import { NextRequest, NextResponse } from 'next/server';
import { createOrder, listOrders, getOrdersByUserId } from '@/lib/orders';
import { checkRateLimit } from '@/lib/rate-limit';
import { getSessionFromCookies } from '@/lib/auth';

export async function POST(req: NextRequest) {
    try {
        // Rate limiting
        const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
        const { allowed } = checkRateLimit(ip);
        if (!allowed) {
            return NextResponse.json(
                { error: 'Trop de commandes. Réessayez plus tard.' },
                { status: 429 }
            );
        }

        const body = await req.json();
        const { productSlug, productName, priceTND, customerName, customerEmail, customerWhatsApp } =
            body;

        // Validation
        if (!productSlug || !productName || !priceTND || !customerName || !customerEmail || !customerWhatsApp) {
            return NextResponse.json(
                { error: 'Tous les champs sont obligatoires.' },
                { status: 400 }
            );
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
            return NextResponse.json({ error: 'Email invalide.' }, { status: 400 });
        }

        if (!/^\d{8,15}$/.test(customerWhatsApp.replace(/\D/g, ''))) {
            return NextResponse.json({ error: 'Numéro WhatsApp invalide.' }, { status: 400 });
        }

        // Get userId from JWT cookie if logged in
        const session = await getSessionFromCookies();

        const order = await createOrder({
            productSlug,
            productName,
            priceTND: Number(priceTND),
            customerName: String(customerName).trim(),
            customerEmail: String(customerEmail).trim().toLowerCase(),
            customerWhatsApp: String(customerWhatsApp).trim(),
            ...(session?.userId ? { userId: session.userId } : {}),
        });

        return NextResponse.json(order, { status: 201 });
    } catch (error) {
        console.error('Error creating order:', error);
        return NextResponse.json({ error: 'Erreur interne.' }, { status: 500 });
    }
}

export async function GET(req: NextRequest) {
    const session = await getSessionFromCookies();

    // If admin, return all orders (also support legacy Bearer token for admin)
    const authHeader = req.headers.get('authorization');
    const adminPassword = process.env.ADMIN_PASSWORD || 'changeme';
    const isLegacyAdmin = authHeader === `Bearer ${adminPassword}`;
    const isAdmin = isLegacyAdmin || (session?.role === 'admin');

    if (isAdmin) {
        const orders = await listOrders();
        return NextResponse.json(orders);
    }

    // If logged in user, return their orders
    if (session?.userId) {
        const orders = await getOrdersByUserId(session.userId);
        return NextResponse.json(orders);
    }

    return NextResponse.json({ error: 'Non autorisé.' }, { status: 401 });
}
