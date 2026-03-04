import { NextRequest, NextResponse } from 'next/server';
import { createUser, sanitizeUser } from '@/lib/users';
import { createToken, setAuthCookie } from '@/lib/auth';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifyCode } from '@/lib/verification-codes';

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
        const { email, code } = body;

        if (!email || !code) {
            return NextResponse.json(
                { error: 'Email et code de vérification obligatoires.' },
                { status: 400 }
            );
        }

        // Verify the code and get the stored form data
        const formData = verifyCode(email, code);
        if (!formData) {
            return NextResponse.json(
                { error: 'Code invalide ou expiré. Veuillez réessayer.' },
                { status: 400 }
            );
        }

        const user = await createUser(formData.name, formData.email, formData.password, formData.whatsapp);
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
