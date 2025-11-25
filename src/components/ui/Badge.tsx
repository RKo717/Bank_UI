import { clsx } from 'clsx';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'green' | 'purple' | 'red' | 'beige' | 'default';
    className?: string;
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
    const variants = {
        green: 'bg-semantic-success/10 text-semantic-success',
        purple: 'bg-purple-100 text-purple-700',
        red: 'bg-semantic-error/10 text-semantic-error',
        beige: 'bg-secondary-light/30 text-secondary-dark',
        default: 'bg-neutral-100 text-neutral-700',
    };

    return (
        <span className={clsx('px-2.5 py-1 rounded-pill text-xs font-medium inline-block', variants[variant], className)}>
            {children}
        </span>
    );
}
