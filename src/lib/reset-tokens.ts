import crypto from 'crypto';

interface ResetToken {
    email: string;
    token: string;
    expiresAt: number;
}

const resetTokens = new Map<string, ResetToken>();

// Clean up expired tokens periodically
function cleanupExpired() {
    const now = Date.now();
    for (const [key, entry] of resetTokens) {
        if (now > entry.expiresAt) {
            resetTokens.delete(key);
        }
    }
}

export function createResetToken(email: string): string {
    cleanupExpired();

    // Invalidate any existing token for this email
    for (const [key, entry] of resetTokens) {
        if (entry.email === email.toLowerCase()) {
            resetTokens.delete(key);
        }
    }

    const token = crypto.randomBytes(32).toString('hex');
    resetTokens.set(token, {
        email: email.toLowerCase(),
        token,
        expiresAt: Date.now() + 60 * 60 * 1000, // 1 hour
    });

    return token;
}

export function verifyResetToken(token: string): string | null {
    cleanupExpired();
    const entry = resetTokens.get(token);
    if (!entry) return null;
    return entry.email;
}

export function consumeResetToken(token: string): string | null {
    const email = verifyResetToken(token);
    if (email) {
        resetTokens.delete(token);
    }
    return email;
}
