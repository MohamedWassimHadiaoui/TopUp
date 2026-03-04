'use client';

import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { AnimatedBackground } from '@/components/ui/animated-background';
import { WhatsAppCTA } from '@/components/ui/whatsapp-cta';
import { AuthProvider } from '@/components/auth/auth-provider';
import { ToastProvider } from '@/components/ui/toast';

export function ConditionalLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isAdmin = pathname.startsWith('/admin');

    return (
        <AuthProvider>
            <ToastProvider>
                {isAdmin ? (
                    <>{children}</>
                ) : (
                    <>
                        <AnimatedBackground />
                        <Navbar />
                        <main className="relative z-10 pt-16 min-h-screen">{children}</main>
                        <Footer />
                        <WhatsAppCTA />
                    </>
                )}
            </ToastProvider>
        </AuthProvider>
    );
}
