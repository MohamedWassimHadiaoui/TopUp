import { NextRequest, NextResponse } from 'next/server';
import { getUserByEmail, sanitizeUser } from '@/lib/users';
import { verifyPassword, createToken, setAuthCookie } from '@/lib/auth';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
    try {
        // Rate limit login attempts
        const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
        const { allowed } = checkRateLimit(`login:${ip}`);
        if (!allowed) {
            return NextResponse.json(
                { error: 'Trop de tentatives. Réessayez dans une heure.' },
                { status: 429 }
            );
        }

        const body = await req.json();
        const { email, password } = body;

        if (!email || !password) {
            return NextResponse.json(
                { error: 'Email et mot de passe sont obligatoires.' },
                { status: 400 }
            );
        }

        const user = await getUserByEmail(email);
        if (!user) {
            return NextResponse.json(
                { error: 'Email ou mot de passe incorrect.' },
                { status: 401 }
            );
        }

        const valid = await verifyPassword(password, user.passwordHash);
        if (!valid) {
            return NextResponse.json(
                { error: 'Email ou mot de passe incorrect.' },
                { status: 401 }
            );
        }

        const token = await createToken({ userId: user.id, role: user.role });
        const cookie = setAuthCookie(token);

        const response = NextResponse.json({ user: sanitizeUser(user) });
        response.cookies.set(cookie.name, cookie.value, cookie.options as Parameters<typeof response.cookies.set>[2]);
        return response;
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json({ error: 'Erreur interne.' }, { status: 500 });
    }
}
