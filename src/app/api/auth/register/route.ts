import { NextRequest, NextResponse } from 'next/server';
import { createUser, sanitizeUser } from '@/lib/users';
import { createToken, setAuthCookie } from '@/lib/auth';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
    try {
        // Rate limit registration attempts
        const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
        const { allowed } = checkRateLimit(`register:${ip}`);
        if (!allowed) {
            return NextResponse.json(
                { error: 'Trop de tentatives. Réessayez plus tard.' },
                { status: 429 }
            );
        }

        const body = await req.json();
        const { name, email, password, whatsapp } = body;

        // Validation
        if (!name || !email || !password || !whatsapp) {
            return NextResponse.json(
                { error: 'Tous les champs sont obligatoires.' },
                { status: 400 }
            );
        }

        if (password.length < 6) {
            return NextResponse.json(
                { error: 'Le mot de passe doit contenir au moins 6 caractères.' },
                { status: 400 }
            );
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json({ error: 'Email invalide.' }, { status: 400 });
        }

        const user = await createUser(name, email, password, whatsapp);
        const token = await createToken({ userId: user.id, role: user.role });
        const cookie = setAuthCookie(token);

        const response = NextResponse.json(
            { user: sanitizeUser(user) },
            { status: 201 }
        );
        response.cookies.set(cookie.name, cookie.value, cookie.options as Parameters<typeof response.cookies.set>[2]);
        return response;
    } catch (error: unknown) {
        if (error instanceof Error && error.message === 'EMAIL_EXISTS') {
            return NextResponse.json(
                { error: 'Un compte avec cet email existe déjà.' },
                { status: 409 }
            );
        }
        console.error('Register error:', error);
        return NextResponse.json({ error: 'Erreur interne.' }, { status: 500 });
    }
}
