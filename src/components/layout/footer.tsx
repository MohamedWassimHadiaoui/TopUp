import Link from 'next/link';
import { MessageCircle, Mail, Shield } from 'lucide-react';

export function Footer() {
    return (
        <footer className="relative border-t border-white/5 bg-black/30 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <h3 className="font-bold text-xl mb-3">
                            <span className="gradient-text">TOPUP</span>{' '}
                            <span className="text-white">TN</span>
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            Votre marketplace digitale en Tunisie. Codes, abonnements et licences livrés
                            instantanément.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-4">
                            Navigation
                        </h4>
                        <ul className="space-y-2">
                            {[
                                { href: '/catalog', label: 'Catalogue' },
                                { href: '/gaming', label: 'Gaming' },
                                { href: '/streaming', label: 'Streaming' },
                                { href: '/tech', label: 'Tech' },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-neon-cyan transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-4">
                            Support
                        </h4>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    href="/legal"
                                    className="text-sm text-muted-foreground hover:text-neon-cyan transition-colors"
                                >
                                    Conditions générales
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/legal"
                                    className="text-sm text-muted-foreground hover:text-neon-cyan transition-colors"
                                >
                                    Politique de remboursement
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-4">
                            Contact
                        </h4>
                        <div className="space-y-3">
                            <a
                                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '21600000000'}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-[#25D366] transition-colors"
                            >
                                <MessageCircle className="w-4 h-4" />
                                WhatsApp
                            </a>
                            <a
                                href="mailto:liobrand615@gmail.com"
                                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-neon-cyan transition-colors"
                            >
                                <Mail className="w-4 h-4" />
                                liobrand615@gmail.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-muted-foreground">
                        &copy; {new Date().getFullYear()} TOPUP TN. Tous droits réservés.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Shield className="w-3.5 h-3.5" />
                        <span>Codes fiables — Paiement sécurisé</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
