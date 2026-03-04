import crypto from 'crypto';

interface VerificationCode {
    email: string;
    code: string;
    expiresAt: number;
    formData: {
        name: string;
        email: string;
        password: string;
        whatsapp: string;
    };
}

const verificationCodes = new Map<string, VerificationCode>();

function cleanupExpired() {
    const now = Date.now();
    for (const [key, entry] of verificationCodes) {
        if (now > entry.expiresAt) {
            verificationCodes.delete(key);
        }
    }
}

export function createVerificationCode(
    email: string,
    formData: { name: string; email: string; password: string; whatsapp: string }
): string {
    cleanupExpired();

    // Invalidate any existing code for this email
    for (const [key, entry] of verificationCodes) {
        if (entry.email === email.toLowerCase()) {
            verificationCodes.delete(key);
        }
    }

    // Generate 6-digit code
    const code = crypto.randomInt(100000, 999999).toString();
    verificationCodes.set(code, {
        email: email.toLowerCase(),
        code,
        expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
        formData,
    });

    return code;
}

export function verifyCode(email: string, code: string): { name: string; email: string; password: string; whatsapp: string } | null {
    cleanupExpired();
    const entry = verificationCodes.get(code);
    if (!entry || entry.email !== email.toLowerCase()) return null;
    verificationCodes.delete(code);
    return entry.formData;
}
