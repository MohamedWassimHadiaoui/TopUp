import { NextRequest, NextResponse } from 'next/server';
import { getUserByEmail, updateUserPassword } from '@/lib/users';
import { consumeResetToken } from '@/lib/reset-tokens';
import { hashPassword } from '@/lib/auth';

export async function POST(req: NextRequest) {
    try {
        const { token, password } = await req.json();

        if (!token || !password) {
            return NextResponse.json(
                { error: 'Token et mot de passe obligatoires.' },
                { status: 400 }
            );
        }

        if (password.length < 6) {
            return NextResponse.json(
                { error: 'Le mot de passe doit contenir au moins 6 caractères.' },
                { status: 400 }
            );
        }

        // Verify and consume the token (single use)
        const email = consumeResetToken(token);
        if (!email) {
            return NextResponse.json(
                { error: 'Lien invalide ou expiré. Veuillez refaire une demande.' },
                { status: 400 }
            );
        }

        const user = await getUserByEmail(email);
        if (!user) {
            return NextResponse.json({ error: 'Utilisateur introuvable.' }, { status: 404 });
        }

        const passwordHash = await hashPassword(password);
        await updateUserPassword(user.id, passwordHash);

        return NextResponse.json({ message: 'Mot de passe réinitialisé avec succès.' });
    } catch (error) {
        console.error('Reset password error:', error);
        return NextResponse.json({ error: 'Erreur interne.' }, { status: 500 });
    }
}
