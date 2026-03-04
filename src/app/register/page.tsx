'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/components/auth/auth-provider';
import { useToast } from '@/components/ui/toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { GlowButton } from '@/components/ui/glow-button';
import { UserPlus, Loader2, Mail, Lock, User, Phone, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
    const router = useRouter();
    const { register } = useAuth();
    const { toast } = useToast();
    const [form, setForm] = useState({ name: '', email: '', password: '', whatsapp: '' });
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const updateForm = (field: string, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (form.password.length < 6) {
            setError('Le mot de passe doit contenir au moins 6 caractères.');
            toast('Le mot de passe doit contenir au moins 6 caractères.', 'warning');
            setLoading(false);
            return;
        }

        const result = await register(form.name, form.email, form.password, form.whatsapp);
        if (result.error) {
            setError(result.error);
            toast(result.error, 'error');
            setLoading(false);
            return;
        }

        toast('Compte créé avec succès !', 'success');
        router.push('/account');
    };

    // Password strength indicator
    const pwStrength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
    const pwColors = ['', 'bg-red-400', 'bg-yellow-400', 'bg-green-400'];
    const pwLabels = ['', 'Faible', 'Moyen', 'Fort'];

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="glass rounded-2xl p-8">
                    <div className="text-center mb-8">
                        <div className="inline-flex p-3 rounded-full bg-neon-purple/10 text-neon-purple mb-4">
                            <UserPlus className="w-6 h-6" />
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-1">Créer un compte</h1>
                        <p className="text-muted-foreground text-sm">
                            Rejoignez TOPUP TN et suivez vos commandes
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-sm text-muted-foreground">
                                Nom complet
                            </Label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    id="name"
                                    type="text"
                                    value={form.name}
                                    onChange={(e) => updateForm('name', e.target.value)}
                                    className="pl-10 bg-white/5 border-white/10 focus:border-neon-cyan/30 h-12"
                                    placeholder="Votre nom"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-sm text-muted-foreground">
                                Email
                            </Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    id="email"
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => updateForm('email', e.target.value)}
                                    className="pl-10 bg-white/5 border-white/10 focus:border-neon-cyan/30 h-12"
                                    placeholder="votre@email.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-sm text-muted-foreground">
                                Mot de passe
                            </Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    id="password"
                                    type={showPw ? 'text' : 'password'}
                                    value={form.password}
                                    onChange={(e) => updateForm('password', e.target.value)}
                                    className="pl-10 pr-10 bg-white/5 border-white/10 focus:border-neon-cyan/30 h-12"
                                    placeholder="6 caractères minimum"
                                    required
                                    minLength={6}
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
                            {/* Password strength bar */}
                            {form.password.length > 0 && (
                                <div className="flex items-center gap-2">
                                    <div className="flex-1 h-1 rounded-full bg-white/5 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-300 ${pwColors[pwStrength]}`}
                                            style={{ width: `${(pwStrength / 3) * 100}%` }}
                                        />
                                    </div>
                                    <span className={`text-[10px] ${pwStrength === 1 ? 'text-red-400' : pwStrength === 2 ? 'text-yellow-400' : 'text-green-400'}`}>
                                        {pwLabels[pwStrength]}
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="whatsapp" className="text-sm text-muted-foreground">
                                WhatsApp
                            </Label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    id="whatsapp"
                                    type="tel"
                                    value={form.whatsapp}
                                    onChange={(e) => updateForm('whatsapp', e.target.value)}
                                    className="pl-10 bg-white/5 border-white/10 focus:border-neon-cyan/30 h-12"
                                    placeholder="21612345678"
                                    required
                                />
                            </div>
                        </div>

                        {error && (
                            <p className="text-sm text-destructive text-center">{error}</p>
                        )}

                        <GlowButton type="submit" className="w-full" size="lg" disabled={loading}>
                            {loading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    Créer mon compte
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </GlowButton>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-muted-foreground">
                            Déjà un compte ?{' '}
                            <Link
                                href="/login"
                                className="text-neon-cyan hover:underline font-medium"
                            >
                                Se connecter
                            </Link>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
