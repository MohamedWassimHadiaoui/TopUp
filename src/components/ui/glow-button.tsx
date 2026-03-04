'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface GlowButtonProps extends HTMLMotionProps<'button'> {
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
}

const GlowButton = forwardRef<HTMLButtonElement, GlowButtonProps>(
    ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
        const variants = {
            primary:
                'bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-magenta text-white font-semibold',
            secondary:
                'bg-white/5 border border-white/10 text-white hover:bg-white/10',
            outline:
                'border border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan/10',
        };

        const sizes = {
            sm: 'px-4 py-2 text-sm',
            md: 'px-6 py-3 text-base',
            lg: 'px-8 py-4 text-lg',
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(34, 211, 238, 0.3)' }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className={cn(
                    'relative rounded-xl cursor-pointer transition-all duration-300 inline-flex items-center justify-center gap-2',
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {children}
            </motion.button>
        );
    }
);

GlowButton.displayName = 'GlowButton';
export { GlowButton };
