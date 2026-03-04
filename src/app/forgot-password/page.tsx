'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { GlowButton } from '@/components/ui/glow-button';
import { Mail, Loader2, ArrowLeft, CheckCircle } from 'lucide-react';

export default function ForgotPasswordPage() {
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            const data = await res.json();

            if (!res.ok) {
                toast(data.error || 'Erreur', 'error');
                setLoading(false);
                return;
            }

            setSent(true);
            toast('Vérifiez votre boîte mail !', 'success');
        } catch {
            toast('Erreur de connexion.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="glass rounded-2xl p-8">
                    {sent ? (
                        <div className="text-center">
                            <div className="inline-flex p-3 rounded-full bg-green-500/10 text-green-400 mb-4">
                                <CheckCircle className="w-8 h-8" />
                            </div>
                            <h1 className="text-2xl font-bold text-white mb-2">Email envoyé !</h1>
                            <p className="text-muted-foreground text-sm mb-6">
                                Si un compte existe avec <strong className="text-white">{email}</strong>,
                                vous recevrez un lien de réinitialisation dans quelques minutes.
                            </p>
                            <p className="text-xs text-muted-foreground mb-6">
                                Vérifiez aussi votre dossier spam.
                            </p>
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-2 text-neon-cyan hover:underline text-sm"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Retour à la connexion
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="text-center mb-8">
                                <div className="inline-flex p-3 rounded-full bg-neon-cyan/10 text-neon-cyan mb-4">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <h1 className="text-2xl font-bold text-white mb-1">
                                    Mot de passe oublié ?
                                </h1>
                                <p className="text-muted-foreground text-sm">
                                    Entrez votre email et nous vous enverrons un lien de réinitialisation.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-sm text-muted-foreground">
                                        Email
                                    </Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <Input
                                            id="email"
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="pl-10 bg-white/5 border-white/10 focus:border-neon-cyan/30 h-12"
                                            placeholder="votre@email.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <GlowButton type="submit" className="w-full" size="lg" disabled={loading}>
                                    {loading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        'Envoyer le lien'
                                    )}
                                </GlowButton>
                            </form>

                            <div className="mt-6 text-center">
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-neon-cyan transition-colors"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    Retour à la connexion
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
