import { useState, useMemo } from 'react';
import { Search, ThumbsUp, ThumbsDown, ChevronDown } from 'lucide-react';
import Badge from '../components/ui/Badge';
import FilterPopover from '../components/ui/FilterPopover';
import RangeSlider from '../components/ui/RangeSlider';
import { parseCurrency, parseYears, formatCurrency } from '../utils/formatters';

interface ProspectListProps {
    onViewDetail: () => void;
    onOpenOverlay: () => void;
}

const US_STATES = [
    "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
    "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
    "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
    "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
    "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
];

const LOAN_PURPOSES = ["Leasehold Improvements", "Purchase Orders", "Receivables"];
const LOAN_TYPES = ["Term Loan", "Line of Credit", "Not sure right now"];

export default function ProspectList({ onViewDetail, onOpenOverlay }: ProspectListProps) {
    // --- Data ---
    const prospects = [
        {
            id: 1,
            name: 'Deal ABC',
            amount: '$3,500,000',
            location: 'Charlotte, NC',
            revenue: '$12,100,000',
            yrs: '25y 9m',
            purpose: 'Leasehold Improvements',
            purposeVariant: 'green',
            type: 'Term Loan',
            due: '2 days',
            date: '10/13/25',
        },
        {
            id: 2,
            name: 'Deal 123',
            amount: '$100,000',
            location: 'Charlotte, NC',
            revenue: '$121,000,000',
            yrs: '25y 9m',
            purpose: 'Purchase Orders',
            purposeVariant: 'purple',
            type: 'Not sure right now',
            due: '4 days',
            date: '10/15/25',
        },
        {
            id: 3,
            name: 'Business 123',
            amount: '$12,300,000',
            location: 'Gastonia, NC',
            revenue: '$12,100,000',
            yrs: '6y 9m',
            purpose: 'Purchase Orders',
            purposeVariant: 'purple',
            type: 'Not sure right now',
            due: '7 days',
            date: '10/20/25',
        },
        {
            id: 4,
            name: 'Business ABC',
            amount: '$10,000,000',
            location: 'Charlotte, NC',
            revenue: '$213,000,000',
            yrs: '5y 9m',
            purpose: 'Receivables',
            purposeVariant: 'red',
            type: 'Not sure right now',
            due: '9 days',
            date: '10/22/25',
        },
    ];

    // --- State ---
    const [searchQuery, setSearchQuery] = useState('');

    // Filter States
    const [loanAmountRange, setLoanAmountRange] = useState<[number, number] | null>(null);
    const [stateFilter, setStateFilter] = useState<string | null>(null);
    const [revenueRange, setRevenueRange] = useState<[number, number] | null>(null);
    const [yearsRange, setYearsRange] = useState<[number, number] | null>(null);
    const [purposeFilter, setPurposeFilter] = useState<string | null>(null);
    const [loanTypeFilter, setLoanTypeFilter] = useState<string | null>(null);
    const [savedFilter, setSavedFilter] = useState<string | null>(null);

    // --- Logic ---
    const applySavedFilter = (filterName: string) => {
        setSavedFilter(filterName);
        if (filterName === 'High Value Deals') {
            setLoanAmountRange([1000000, 20000000]);
            setRevenueRange([10000000, 500000000]);
            setStateFilter(null);
            setYearsRange(null);
            setPurposeFilter(null);
            setLoanTypeFilter(null);
        } else if (filterName === 'NC Quick Deals') {
            setStateFilter('NC');
            setYearsRange([0, 10]);
            setLoanAmountRange(null);
            setRevenueRange(null);
            setPurposeFilter(null);
            setLoanTypeFilter(null);
        }
    };

    const clearAllFilters = () => {
        setLoanAmountRange(null);
        setStateFilter(null);
        setRevenueRange(null);
        setYearsRange(null);
        setPurposeFilter(null);
        setLoanTypeFilter(null);
        setSavedFilter(null);
    };

    const filteredProspects = useMemo(() => {
        return prospects.filter((p) => {
            // Search
            if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;

            // Loan Amount
            if (loanAmountRange) {
                const amount = parseCurrency(p.amount);
                if (amount < loanAmountRange[0] || amount > loanAmountRange[1]) return false;
            }

            // State
            if (stateFilter) {
                if (!p.location.includes(stateFilter)) return false;
            }

            // Revenue
            if (revenueRange) {
                const rev = parseCurrency(p.revenue);
                if (rev < revenueRange[0] || rev > revenueRange[1]) return false;
            }

            // Years
            if (yearsRange) {
                const yrs = parseYears(p.yrs);
                if (yrs < yearsRange[0] || yrs > yearsRange[1]) return false;
            }

            // Purpose
            if (purposeFilter && p.purpose !== purposeFilter) return false;

            // Loan Type
            if (loanTypeFilter && p.type !== loanTypeFilter) return false;

            return true;
        });
    }, [prospects, searchQuery, loanAmountRange, stateFilter, revenueRange, yearsRange, purposeFilter, loanTypeFilter]);


    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-neutral-900">Prospect</h1>
                <div className="relative w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search for deals"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all"
                    />
                </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex bg-neutral-100 p-1 rounded-lg shrink-0">
                        <button className="px-4 py-1.5 bg-white shadow-sm rounded-md text-sm font-medium text-neutral-900">Commercial and Industrial ({filteredProspects.length})</button>
                        <button className="px-4 py-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">Commercial Real Estate (0)</button>
                    </div>
                    <div className="h-6 w-px bg-neutral-200 mx-2 shrink-0"></div>

                    {/* Saved Filters */}
                    <FilterPopover label={savedFilter || "Saved Filters"} isActive={!!savedFilter} onClear={() => clearAllFilters()}>
                        <div className="flex flex-col gap-2">
                            <button onClick={() => applySavedFilter('High Value Deals')} className="text-left px-3 py-2 hover:bg-neutral-50 rounded-lg text-sm font-medium text-neutral-700">High Value Deals</button>
                            <button onClick={() => applySavedFilter('NC Quick Deals')} className="text-left px-3 py-2 hover:bg-neutral-50 rounded-lg text-sm font-medium text-neutral-700">NC Quick Deals</button>
                        </div>
                    </FilterPopover>

                    {/* Loan Amount Filter */}
                    <FilterPopover label="Loan Amount" isActive={!!loanAmountRange} onClear={() => setLoanAmountRange(null)}>
                        <div className="w-64">
                            <h3 className="text-sm font-semibold text-neutral-900 mb-4">Loan Amount Range</h3>
                            <RangeSlider
                                min={0}
                                max={20000000}
                                step={100000}
                                value={loanAmountRange || [0, 20000000]}
                                onChange={setLoanAmountRange}
                                formatLabel={(v) => formatCurrency(v)}
                            />
                        </div>
                    </FilterPopover>

                    {/* State Filter */}
                    <FilterPopover label="State" isActive={!!stateFilter} onClear={() => setStateFilter(null)}>
                        <div className="max-h-60 overflow-y-auto">
                            {US_STATES.map(state => (
                                <button
                                    key={state}
                                    onClick={() => setStateFilter(state)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${stateFilter === state ? 'bg-primary-main/10 text-primary-main' : 'hover:bg-neutral-50 text-neutral-700'}`}
                                >
                                    {state}
                                </button>
                            ))}
                        </div>
                    </FilterPopover>

                    {/* Revenue Filter */}
                    <FilterPopover label="Revenue" isActive={!!revenueRange} onClear={() => setRevenueRange(null)}>
                        <div className="w-64">
                            <h3 className="text-sm font-semibold text-neutral-900 mb-4">Revenue Range</h3>
                            <RangeSlider
                                min={0}
                                max={500000000}
                                step={1000000}
                                value={revenueRange || [0, 500000000]}
                                onChange={setRevenueRange}
                                formatLabel={(v) => formatCurrency(v)}
                            />
                        </div>
                    </FilterPopover>

                    {/* Years in Opr Filter */}
                    <FilterPopover label="Yrs. in Opr." isActive={!!yearsRange} onClear={() => setYearsRange(null)}>
                        <div className="w-64">
                            <h3 className="text-sm font-semibold text-neutral-900 mb-4">Years in Operation</h3>
                            <RangeSlider
                                min={0}
                                max={50}
                                step={1}
                                value={yearsRange || [0, 50]}
                                onChange={setYearsRange}
                                formatLabel={(v) => `${v} yrs`}
                            />
                        </div>
                    </FilterPopover>

                    {/* Purpose Filter */}
                    <FilterPopover label="Purpose" isActive={!!purposeFilter} onClear={() => setPurposeFilter(null)}>
                        <div className="flex flex-col gap-1">
                            {LOAN_PURPOSES.map(purpose => (
                                <button
                                    key={purpose}
                                    onClick={() => setPurposeFilter(purpose)}
                                    className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${purposeFilter === purpose ? 'bg-primary-main/10 text-primary-main' : 'hover:bg-neutral-50 text-neutral-700'}`}
                                >
                                    {purpose}
                                </button>
                            ))}
                        </div>
                    </FilterPopover>

                    {/* Loan Type Filter */}
                    <FilterPopover label="Loan Type" isActive={!!loanTypeFilter} onClear={() => setLoanTypeFilter(null)}>
                        <div className="flex flex-col gap-1">
                            {LOAN_TYPES.map(type => (
                                <button
                                    key={type}
                                    onClick={() => setLoanTypeFilter(type)}
                                    className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${loanTypeFilter === type ? 'bg-primary-main/10 text-primary-main' : 'hover:bg-neutral-50 text-neutral-700'}`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </FilterPopover>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-neutral-300 w-full rounded-full"></div>
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-xl shadow-card border border-neutral-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-white border-b border-neutral-100">
                        <tr>
                            {['Business Name', 'Loan Amount', 'Location', 'Revenue', 'Yrs. in Opr.', 'Purpose', 'Loan Type', 'Response Due', 'Interest'].map((header) => (
                                <th key={header} className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider whitespace-nowrap">
                                    <div className="flex items-center gap-1 cursor-pointer hover:text-neutral-700">
                                        {header}
                                        {header !== 'Interest' && <ChevronDown size={12} />}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                        {filteredProspects.length > 0 ? (
                            filteredProspects.map((prospect) => (
                                <tr key={prospect.id} onClick={onViewDetail} className="hover:bg-neutral-50 transition-colors cursor-pointer group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-500 font-bold text-xs shrink-0">
                                                LOGO
                                            </div>
                                            <span className="font-medium text-neutral-900 whitespace-nowrap">{prospect.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-neutral-900 whitespace-nowrap">{prospect.amount}</td>
                                    <td className="px-6 py-4 text-neutral-600 whitespace-nowrap">{prospect.location}</td>
                                    <td className="px-6 py-4 text-neutral-900 font-medium whitespace-nowrap">{prospect.revenue}</td>
                                    <td className="px-6 py-4 text-neutral-600 whitespace-nowrap">{prospect.yrs}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <Badge variant={prospect.purposeVariant as any}>{prospect.purpose}</Badge>
                                    </td>
                                    <td className="px-6 py-4 text-neutral-600 whitespace-nowrap">{prospect.type}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-medium text-neutral-900">{prospect.due}</span>
                                            <span className="text-xs text-neutral-500">{prospect.date}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={onOpenOverlay}
                                                className="p-2 rounded-lg border border-neutral-200 text-neutral-500 hover:text-primary-main hover:border-primary-main hover:bg-primary-main/5 transition-all"
                                            >
                                                <ThumbsUp size={18} />
                                            </button>
                                            <button className="p-2 rounded-lg border border-neutral-200 text-neutral-500 hover:text-semantic-error hover:border-semantic-error hover:bg-semantic-error/5 transition-all">
                                                <ThumbsDown size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={9} className="px-6 py-12 text-center text-neutral-500">
                                    No prospects found matching your filters.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
