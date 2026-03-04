import { NextRequest, NextResponse } from 'next/server';
import { getUserByEmail } from '@/lib/users';
import { createVerificationCode } from '@/lib/verification-codes';
import { sendVerificationCodeEmail } from '@/lib/email';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
    try {
        const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
        const { allowed } = checkRateLimit(`verify:${ip}`);
        if (!allowed) {
            return NextResponse.json(
                { error: 'Trop de tentatives. Réessayez plus tard.' },
                { status: 429 }
            );
        }

        const { name, email, password, whatsapp } = await req.json();

        if (!name || !email || !password || !whatsapp) {
            return NextResponse.json({ error: 'Tous les champs sont obligatoires.' }, { status: 400 });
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

        // Check if email already taken
        const existing = await getUserByEmail(email);
        if (existing) {
            return NextResponse.json(
                { error: 'Un compte avec cet email existe déjà.' },
                { status: 409 }
            );
        }

        // Generate and send verification code
        const code = createVerificationCode(email, { name, email, password, whatsapp });

        try {
            await sendVerificationCodeEmail(email, code);
        } catch (emailError) {
            console.error('Failed to send verification email:', emailError);
            return NextResponse.json(
                { error: 'Impossible d\'envoyer l\'email. Réessayez.' },
                { status: 500 }
            );
        }

        return NextResponse.json({ message: 'Code envoyé.' });
    } catch (error) {
        console.error('Send verification error:', error);
        return NextResponse.json({ error: 'Erreur interne.' }, { status: 500 });
    }
}
