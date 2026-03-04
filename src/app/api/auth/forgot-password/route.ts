import { NextRequest, NextResponse } from 'next/server';
import { getUserByEmail } from '@/lib/users';
import { createResetToken } from '@/lib/reset-tokens';
import { sendPasswordResetEmail } from '@/lib/email';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
    try {
        // Rate limit to prevent abuse
        const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
        const { allowed } = checkRateLimit(`forgot:${ip}`);
        if (!allowed) {
            return NextResponse.json(
                { error: 'Trop de tentatives. Réessayez plus tard.' },
                { status: 429 }
            );
        }

        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({ error: 'Email obligatoire.' }, { status: 400 });
        }

        // Always return success to prevent email enumeration
        const user = await getUserByEmail(email);
        if (user) {
            const token = createResetToken(email);
            const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
            const resetUrl = `${siteUrl}/reset-password?token=${token}`;

            try {
                await sendPasswordResetEmail(email, resetUrl);
            } catch (emailError) {
                console.error('Failed to send reset email:', emailError);
                // Don't expose email sending failures to the user
            }
        }

        return NextResponse.json({
            message: 'Si un compte avec cet email existe, un lien de réinitialisation a été envoyé.',
        });
    } catch (error) {
        console.error('Forgot password error:', error);
        return NextResponse.json({ error: 'Erreur interne.' }, { status: 500 });
    }
}
