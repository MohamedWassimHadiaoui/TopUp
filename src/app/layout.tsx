import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ConditionalLayout } from '@/components/layout/conditional-layout';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans-family',
});

export const metadata: Metadata = {
  title: {
    default: 'TOPUP TN — Gaming, Streaming & Tech | Tunisie',
    template: '%s | TOPUP TN',
  },
  description:
    'Votre marketplace digitale en Tunisie. Achetez des cartes cadeaux Steam, PSN, Netflix, Spotify, VPN, licences et plus. Livraison instantanée, paiement local (D17, e-Dinar, virement).',
  keywords: [
    'TOPUP TN',
    'Tunisie',
    'cartes cadeaux',
    'Steam',
    'PSN',
    'Netflix',
    'Spotify',
    'gaming',
    'streaming',
    'tech',
    'codes',
    'top-up',
  ],
  openGraph: {
    title: 'TOPUP TN — Gaming, Streaming & Tech',
    description:
      'Marketplace digitale en Tunisie. Cartes cadeaux, abonnements et licences livrés instantanément.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://topuptn.tn',
    siteName: 'TOPUP TN',
    locale: 'fr_TN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TOPUP TN — Gaming, Streaming & Tech',
    description:
      'Marketplace digitale en Tunisie. Cartes cadeaux, abonnements et licences livrés instantanément.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className={`${inter.variable} font-sans antialiased min-h-screen`}>
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  );
}
