import { useState, useRef, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { clsx } from 'clsx';

interface FilterPopoverProps {
    label: string;
    isActive?: boolean;
    onClear?: () => void;
    children: React.ReactNode;
}

export default function FilterPopover({ label, isActive, onClear, children }: FilterPopoverProps) {
    const [isOpen, setIsOpen] = useState(false);
    const popoverRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={popoverRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={clsx(
                    "flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium transition-colors whitespace-nowrap",
                    isActive || isOpen
                        ? "bg-primary-main/5 border-primary-main text-primary-main"
                        : "bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50"
                )}
            >
                {label}
                {isActive ? (
                    <div
                        role="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onClear?.();
                        }}
                        className="hover:bg-primary-main/10 rounded-full p-0.5"
                    >
                        <X size={12} />
                    </div>
                ) : (
                    <ChevronDown size={14} className={clsx("transition-transform", isOpen && "rotate-180")} />
                )}
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-neutral-100 z-50 p-4 animate-in fade-in zoom-in-95 duration-200">
                    {children}
                </div>
            )}
        </div>
    );
}
