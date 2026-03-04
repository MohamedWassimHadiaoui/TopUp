import { NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/auth';
import { getUserById, sanitizeUser } from '@/lib/users';

export async function GET() {
    const session = await getSessionFromCookies();
    if (!session) {
        return NextResponse.json({ user: null });
    }

    const user = await getUserById(session.userId);
    if (!user) {
        return NextResponse.json({ user: null });
    }

    return NextResponse.json({ user: sanitizeUser(user) });
}
