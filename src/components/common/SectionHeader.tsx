import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    viewAllHref?: string;
    viewAllLabel?: string;
}

export const SectionHeader = ({
    title,
    subtitle,
    viewAllHref,
    viewAllLabel = "View All"
}: SectionHeaderProps) => {
    return (
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div className="space-y-2">
                <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
                {subtitle && <p className="text-slate-500 max-w-2xl">{subtitle}</p>}
            </div>
            {viewAllHref && (
                <Link
                    href={viewAllHref}
                    className="flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors group"
                >
                    {viewAllLabel}
                    <ArrowRight size={18} className="ml-1 transition-transform group-hover:translate-x-1" />
                </Link>
            )}
        </div>
    );
};
