import { Search, ChevronDown, Package, Wrench, Briefcase } from 'lucide-react';
import Badge from '../components/ui/Badge';

interface MyDealsListProps {
    onViewDetail: () => void;
}

export default function MyDealsList({ onViewDetail }: MyDealsListProps) {
    const deals = [
        {
            id: 1,
            name: 'The Ai hub',
            amount: '$4,100,000',
            type: 'Term Loan',
            purpose: 'Inventory',
            purposeVariant: 'red',
            status: 'Final Terms accepted',
            date: 'Invalid Date',
            icon: Package
        },
        {
            id: 2,
            name: 'Client_Issues',
            amount: '$4,600,000',
            type: 'Term Loan',
            purpose: 'Inventory',
            purposeVariant: 'red',
            status: 'Final Terms accepted',
            date: 'Invalid Date',
            icon: Package
        },
        {
            id: 3,
            name: 'The cost line',
            amount: '$3,300,000',
            type: 'Term Loan',
            purpose: 'Equipment',
            purposeVariant: 'beige',
            status: 'Final Terms accepted',
            date: 'Invalid Date',
            icon: Wrench
        },
        {
            id: 4,
            name: 'Car_washing',
            amount: '$4,000,000',
            type: 'Term Loan',
            purpose: 'Inventory',
            purposeVariant: 'red',
            status: 'Final Terms accepted',
            date: 'Invalid Date',
            icon: Package
        },
        {
            id: 5,
            name: 'Artificial intelligence and computer sci',
            amount: '$4,600,000',
            type: 'Line of Credit',
            purpose: 'Company Acquisition',
            purposeVariant: 'default',
            status: 'Final Terms accepted',
            date: 'Invalid Date',
            icon: Briefcase
        }
    ];

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-neutral-900">My Deals</h1>
                <div className="relative w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search for deals"
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all"
                    />
                </div>
            </div>

            {/* Filter Bar */}
            <div className="flex items-center gap-4">
                <div className="flex bg-neutral-100 p-1 rounded-lg">
                    <button className="px-4 py-1.5 bg-white shadow-sm rounded-md text-sm font-medium text-neutral-900">Current Deals</button>
                    <button className="px-4 py-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">Archived</button>
                </div>
                <div className="h-6 w-px bg-neutral-200 mx-2"></div>
                {['Loan Amount', 'Loan Type', 'Purpose'].map((filter) => (
                    <button key={filter} className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-200 bg-white text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors">
                        {filter}
                        <ChevronDown size={14} className="text-neutral-400" />
                    </button>
                ))}
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-xl shadow-card border border-neutral-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-white border-b border-neutral-100">
                        <tr>
                            {['Deal Name', 'Loan Amount', 'Loan Type', 'Purpose', 'Status', 'Date Modified'].map((header) => (
                                <th key={header} className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                                    <div className="flex items-center gap-1 cursor-pointer hover:text-neutral-700">
                                        {header}
                                        <ChevronDown size={12} />
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                        {deals.map((deal) => (
                            <tr key={deal.id} onClick={onViewDetail} className="hover:bg-neutral-50 transition-colors cursor-pointer group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-lg bg-secondary-light/20 text-secondary-dark">
                                            <deal.icon size={18} />
                                        </div>
                                        <span className="font-medium text-neutral-900">{deal.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-medium text-neutral-900">{deal.amount}</td>
                                <td className="px-6 py-4 text-neutral-600">{deal.type}</td>
                                <td className="px-6 py-4">
                                    <Badge variant={deal.purposeVariant as any}>{deal.purpose}</Badge>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 rounded-pill text-xs font-medium bg-blue-50 text-blue-600 border border-blue-100">
                                        {deal.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-neutral-500">{deal.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
