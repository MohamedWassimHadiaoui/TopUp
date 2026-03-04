'use client';

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { GlowButton } from '@/components/ui/glow-button';
import { Lock, Loader2, ArrowLeft, CheckCircle, Eye, EyeOff } from 'lucide-react';

function ResetPasswordForm() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { toast } = useToast();
    const token = searchParams.get('token');

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    if (!token) {
        return (
            <div className="text-center">
                <h1 className="text-2xl font-bold text-white mb-4">Lien invalide</h1>
                <p className="text-muted-foreground text-sm mb-6">
                    Ce lien de réinitialisation est invalide ou a expiré.
                </p>
                <Link
                    href="/forgot-password"
                    className="inline-flex items-center gap-2 text-neon-cyan hover:underline text-sm"
                >
                    Demander un nouveau lien
                </Link>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password.length < 6) {
            toast('Le mot de passe doit contenir au moins 6 caractères.', 'error');
            return;
        }

        if (password !== confirmPassword) {
            toast('Les mots de passe ne correspondent pas.', 'error');
            return;
        }

        setLoading(true);

        try {
            const res = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                toast(data.error || 'Erreur', 'error');
                setLoading(false);
                return;
            }

            setSuccess(true);
            toast('Mot de passe réinitialisé !', 'success');
            setTimeout(() => router.push('/login'), 3000);
        } catch {
            toast('Erreur de connexion.', 'error');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="text-center">
                <div className="inline-flex p-3 rounded-full bg-green-500/10 text-green-400 mb-4">
                    <CheckCircle className="w-8 h-8" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">
                    Mot de passe réinitialisé !
                </h1>
                <p className="text-muted-foreground text-sm mb-6">
                    Vous allez être redirigé vers la page de connexion...
                </p>
                <Link
                    href="/login"
                    className="inline-flex items-center gap-2 text-neon-cyan hover:underline text-sm"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Se connecter maintenant
                </Link>
            </div>
        );
    }

    return (
        <>
            <div className="text-center mb-8">
                <div className="inline-flex p-3 rounded-full bg-neon-cyan/10 text-neon-cyan mb-4">
                    <Lock className="w-6 h-6" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-1">
                    Nouveau mot de passe
                </h1>
                <p className="text-muted-foreground text-sm">
                    Choisissez un nouveau mot de passe sécurisé.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm text-muted-foreground">
                        Nouveau mot de passe
                    </Label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            id="password"
                            type={showPw ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-10 pr-10 bg-white/5 border-white/10 focus:border-neon-cyan/30 h-12"
                            placeholder="••••••••"
                            minLength={6}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPw(!showPw)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white transition-colors cursor-pointer"
                            tabIndex={-1}
                        >
                            {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm text-muted-foreground">
                        Confirmer le mot de passe
                    </Label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            id="confirmPassword"
                            type={showPw ? 'text' : 'password'}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="pl-10 bg-white/5 border-white/10 focus:border-neon-cyan/30 h-12"
                            placeholder="••••••••"
                            minLength={6}
                            required
                        />
                    </div>
                </div>

                <GlowButton type="submit" className="w-full" size="lg" disabled={loading}>
                    {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        'Réinitialiser'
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
    );
}

export default function ResetPasswordPage() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="glass rounded-2xl p-8">
                    <Suspense fallback={
                        <div className="text-center py-8">
                            <Loader2 className="w-8 h-8 animate-spin text-neon-cyan mx-auto" />
                        </div>
                    }>
                        <ResetPasswordForm />
                    </Suspense>
                </div>
            </motion.div>
        </div>
    );
}
