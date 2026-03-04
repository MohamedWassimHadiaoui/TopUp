import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'mail.privateemail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false, // use STARTTLS
    auth: {
        user: process.env.SMTP_USER || 'noreply@topup-tn.com',
        pass: process.env.SMTP_PASS || '',
    },
    tls: { rejectUnauthorized: false },
});

export async function sendPasswordResetEmail(to: string, resetUrl: string): Promise<void> {
    await transporter.sendMail({
        from: '"TopUp TN" <noreply@topup-tn.com>',
        to,
        subject: 'Réinitialiser votre mot de passe — TopUp TN',
        html: `
            <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 520px; margin: 0 auto; background: #0a0a1a; border-radius: 16px; overflow: hidden; border: 1px solid #1e293b;">
                <div style="background: linear-gradient(135deg, #06b6d4, #a855f7); padding: 32px; text-align: center;">
                    <h1 style="color: white; margin: 0; font-size: 24px;">🔐 TopUp TN</h1>
                </div>
                <div style="padding: 32px; color: #e2e8f0;">
                    <p style="font-size: 16px; margin-bottom: 8px;">Bonjour,</p>
                    <p style="font-size: 14px; color: #94a3b8; line-height: 1.6;">
                        Vous avez demandé la réinitialisation de votre mot de passe.
                        Cliquez sur le bouton ci-dessous pour choisir un nouveau mot de passe :
                    </p>
                    <div style="text-align: center; margin: 28px 0;">
                        <a href="${resetUrl}" style="display: inline-block; background: linear-gradient(135deg, #06b6d4, #a855f7); color: white; padding: 14px 32px; border-radius: 10px; text-decoration: none; font-weight: bold; font-size: 15px;">
                            Réinitialiser mon mot de passe
                        </a>
                    </div>
                    <p style="font-size: 13px; color: #64748b; line-height: 1.5;">
                        Ce lien expire dans <strong>1 heure</strong>.<br>
                        Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.
                    </p>
                </div>
                <div style="padding: 16px 32px; background: #0f172a; text-align: center; border-top: 1px solid #1e293b;">
                    <p style="font-size: 12px; color: #475569; margin: 0;">© 2026 TopUp TN — topup-tn.com</p>
                </div>
            </div>
        `,
    });
}

export async function sendVerificationCodeEmail(to: string, code: string): Promise<void> {
    await transporter.sendMail({
        from: '"TopUp TN" <noreply@topup-tn.com>',
        to,
        subject: `${code} — Code de vérification TopUp TN`,
        html: `
            <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 520px; margin: 0 auto; background: #0a0a1a; border-radius: 16px; overflow: hidden; border: 1px solid #1e293b;">
                <div style="background: linear-gradient(135deg, #06b6d4, #a855f7); padding: 32px; text-align: center;">
                    <h1 style="color: white; margin: 0; font-size: 24px;">✉️ TopUp TN</h1>
                </div>
                <div style="padding: 32px; color: #e2e8f0;">
                    <p style="font-size: 16px; margin-bottom: 8px;">Bienvenue !</p>
                    <p style="font-size: 14px; color: #94a3b8; line-height: 1.6;">
                        Voici votre code de vérification pour créer votre compte :
                    </p>
                    <div style="text-align: center; margin: 28px 0;">
                        <div style="display: inline-block; background: #1e293b; padding: 16px 40px; border-radius: 12px; border: 2px solid #06b6d4; letter-spacing: 8px; font-size: 32px; font-weight: bold; color: #06b6d4; font-family: monospace;">
                            ${code}
                        </div>
                    </div>
                    <p style="font-size: 13px; color: #64748b; line-height: 1.5;">
                        Ce code expire dans <strong>10 minutes</strong>.<br>
                        Si vous n'avez pas demandé ce code, ignorez cet email.
                    </p>
                </div>
                <div style="padding: 16px 32px; background: #0f172a; text-align: center; border-top: 1px solid #1e293b;">
                    <p style="font-size: 12px; color: #475569; margin: 0;">© 2026 TopUp TN — topup-tn.com</p>
                </div>
            </div>
        `,
    });
}
