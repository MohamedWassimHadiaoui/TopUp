'use client';

import { Category } from '@/types';
import {
    Gamepad2,
    Tv,
    Cpu,
    Shield,
    Globe,
    Smartphone,
    Music,
    Play,
    Moon,
    FileText,
    Monitor,
    Wifi,
    CreditCard,
    Bot,
    Sparkles,
    ShoppingBag,
} from 'lucide-react';
import { ComponentType } from 'react';

interface BrandConfig {
    gradient: string;
    icon: ComponentType<{ className?: string }>;
    label: string;
    accent: string;
}

/* Map each product "brand key" to a clean visual config */
const brandMap: Record<string, BrandConfig> = {
    steam: {
        gradient: 'from-[#1b2838] via-[#2a475e] to-[#1b2838]',
        icon: Gamepad2,
        label: 'STEAM',
        accent: 'text-[#66c0f4]',
    },
    psn: {
        gradient: 'from-[#003087] via-[#00439c] to-[#003087]',
        icon: CreditCard,
        label: 'PSN',
        accent: 'text-white',
    },
    psplus: {
        gradient: 'from-[#002d6d] via-[#f5a623] to-[#002d6d]',
        icon: Shield,
        label: 'PS PLUS',
        accent: 'text-[#f5a623]',
    },
    razergold: {
        gradient: 'from-[#111] via-[#1a1a1a] to-[#111]',
        icon: Gamepad2,
        label: 'RAZER GOLD',
        accent: 'text-[#44d62c]',
    },
    pubg: {
        gradient: 'from-[#1a1a0e] via-[#3d3d1f] to-[#1a1a0e]',
        icon: Gamepad2,
        label: 'PUBG UC',
        accent: 'text-[#f2a900]',
    },
    freefire: {
        gradient: 'from-[#1a0a00] via-[#4a1500] to-[#1a0a00]',
        icon: Gamepad2,
        label: 'FREE FIRE',
        accent: 'text-[#ff6f00]',
    },
    roblox: {
        gradient: 'from-[#1a1a2e] via-[#2d1b3d] to-[#1a1a2e]',
        icon: Gamepad2,
        label: 'ROBUX',
        accent: 'text-[#e2231a]',
    },
    netflix: {
        gradient: 'from-[#1a0000] via-[#3d0000] to-[#1a0000]',
        icon: Play,
        label: 'NETFLIX',
        accent: 'text-[#e50914]',
    },
    spotify: {
        gradient: 'from-[#0a1a0a] via-[#1a3a1a] to-[#0a1a0a]',
        icon: Music,
        label: 'SPOTIFY',
        accent: 'text-[#1db954]',
    },
    youtube: {
        gradient: 'from-[#1a0000] via-[#2a0a0a] to-[#1a0000]',
        icon: Play,
        label: 'YOUTUBE',
        accent: 'text-[#ff0000]',
    },
    shahid: {
        gradient: 'from-[#1a0a2e] via-[#2d1b4d] to-[#1a0a2e]',
        icon: Moon,
        label: 'SHAHID VIP',
        accent: 'text-[#c084fc]',
    },
    vpn: {
        gradient: 'from-[#0a1a2e] via-[#0f2b4a] to-[#0a1a2e]',
        icon: Shield,
        label: 'VPN',
        accent: 'text-[#22d3ee]',
    },
    microsoft365: {
        gradient: 'from-[#0a1a2e] via-[#1a3050] to-[#0a1a2e]',
        icon: FileText,
        label: 'M365',
        accent: 'text-[#0078d4]',
    },
    windows: {
        gradient: 'from-[#0a1a2e] via-[#102a48] to-[#0a1a2e]',
        icon: Monitor,
        label: 'WINDOWS',
        accent: 'text-[#0078d4]',
    },
    office: {
        gradient: 'from-[#1a1000] via-[#3a2400] to-[#1a1000]',
        icon: FileText,
        label: 'OFFICE',
        accent: 'text-[#d83b01]',
    },
    esim: {
        gradient: 'from-[#0a1a2e] via-[#1a2a40] to-[#0a1a2e]',
        icon: Wifi,
        label: 'eSIM',
        accent: 'text-[#a855f7]',
    },
    appletv: {
        gradient: 'from-[#0a0a0a] via-[#1a1a2e] to-[#0a0a0a]',
        icon: Tv,
        label: 'APPLE TV+',
        accent: 'text-[#a78bfa]',
    },
    chatgpt: {
        gradient: 'from-[#0a1a1a] via-[#0d2f2f] to-[#0a1a1a]',
        icon: Bot,
        label: 'CHATGPT',
        accent: 'text-[#10a37f]',
    },
    googleplay: {
        gradient: 'from-[#0a1a0a] via-[#1a2a1a] to-[#0a1a0a]',
        icon: ShoppingBag,
        label: 'GOOGLE PLAY',
        accent: 'text-[#34a853]',
    },
};

/* Derive the brand key from a product slug */
function getBrandKey(slug: string): string {
    if (slug.includes('steam')) return 'steam';
    if (slug.includes('psn') || slug.startsWith('psn')) return 'psn';
    if (slug.includes('ps-plus')) return 'psplus';
    if (slug.includes('razer')) return 'razergold';
    if (slug.includes('pubg')) return 'pubg';
    if (slug.includes('free-fire')) return 'freefire';
    if (slug.includes('roblox')) return 'roblox';
    if (slug.includes('netflix')) return 'netflix';
    if (slug.includes('spotify')) return 'spotify';
    if (slug.includes('youtube')) return 'youtube';
    if (slug.includes('shahid')) return 'shahid';
    if (slug.includes('vpn')) return 'vpn';
    if (slug.includes('microsoft') || slug.includes('365')) return 'microsoft365';
    if (slug.includes('windows')) return 'windows';
    if (slug.includes('office')) return 'office';
    if (slug.includes('esim')) return 'esim';
    if (slug.includes('apple-tv')) return 'appletv';
    if (slug.includes('chatgpt')) return 'chatgpt';
    if (slug.includes('google-play')) return 'googleplay';
    return 'steam'; // fallback
}

/* Category fallback icons */
const categoryFallback: Record<Category, ComponentType<{ className?: string }>> = {
    gaming: Gamepad2,
    streaming: Tv,
    tech: Cpu,
};

interface ProductBrandImageProps {
    slug: string;
    name: string;
    category: Category;
    value?: string;
    className?: string;
    hero?: boolean;
}

export function ProductBrandImage({
    slug,
    name,
    category,
    value,
    className = '',
    hero = false,
}: ProductBrandImageProps) {
    const brandKey = getBrandKey(slug);
    const brand = brandMap[brandKey];
    const Icon = brand?.icon || categoryFallback[category];
    const gradient = brand?.gradient || 'from-[#1a1a2e] via-[#2d2d4e] to-[#1a1a2e]';
    const label = brand?.label || name;
    const accent = brand?.accent || 'text-neon-cyan';

    if (hero) {
        return (
            <div
                className={`relative w-full bg-gradient-to-r ${gradient} flex items-center justify-center overflow-hidden ${className}`}
            >
                {/* Subtle pattern overlay */}
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                        backgroundSize: '24px 24px',
                    }}
                />
                <div className="relative flex flex-col items-center gap-3 py-8">
                    <Icon className={`w-12 h-12 ${accent} opacity-80`} />
                    <span className={`text-2xl md:text-3xl font-bold tracking-wider ${accent}`}>
                        {label}
                    </span>
                    {value && (
                        <span className="text-white/60 text-sm font-medium">{value}</span>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div
            className={`relative w-full bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden ${className}`}
        >
            {/* Subtle dot pattern */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                    backgroundSize: '20px 20px',
                }}
            />
            <div className="relative flex flex-col items-center gap-2 py-6">
                <Icon className={`w-8 h-8 ${accent} opacity-80`} />
                <span className={`text-sm font-bold tracking-widest uppercase ${accent}`}>
                    {label}
                </span>
            </div>
        </div>
    );
}
