import { ArrowLeft, FileText, Folder, CheckSquare, ThumbsUp, ThumbsDown, Download } from 'lucide-react';

interface ProspectDetailProps {
    onBack: () => void;
    onOpenOverlay: () => void;
}

export default function ProspectDetail({ onBack, onOpenOverlay }: ProspectDetailProps) {
    return (
        <div className="flex h-screen overflow-hidden animate-in slide-in-from-right duration-300">
            {/* Panel 2: Context Sub-Panel */}
            <div className="w-[320px] bg-white border-r border-neutral-200 flex flex-col shrink-0 z-10 shadow-sm">
                <div className="p-6 border-b border-neutral-100">
                    <button onClick={onBack} className="flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors mb-6">
                        <ArrowLeft size={16} />
                        <span className="font-medium text-sm">Back</span>
                    </button>

                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-lg bg-neutral-900 flex items-center justify-center text-white font-bold text-sm">
                            UPS
                        </div>
                        <div>
                            <h2 className="font-bold text-lg text-neutral-900">Deal ABC</h2>
                            <p className="text-xs text-neutral-500 leading-relaxed">1210 North Tryon Street,<br />Charlotte NC, 28206-3256</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 space-y-3 border-b border-neutral-100">
                    <button
                        onClick={onOpenOverlay}
                        className="w-full flex items-center justify-center gap-2 bg-primary-main text-white py-3 rounded-lg font-semibold hover:bg-primary-light transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                    >
                        <ThumbsUp size={18} />
                        Interested
                    </button>
                    <button className="w-full flex items-center justify-center gap-2 bg-transparent border border-neutral-200 text-neutral-600 py-3 rounded-lg font-medium hover:bg-neutral-50 transition-all">
                        <ThumbsDown size={18} />
                        Not Interested
                    </button>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-primary-main/5 text-primary-main rounded-lg font-medium">
                        <FileText size={18} />
                        Deal Summary
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900 rounded-lg font-medium transition-colors">
                        <Folder size={18} />
                        Files
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900 rounded-lg font-medium transition-colors">
                        <CheckSquare size={18} />
                        Tasks
                    </button>
                </nav>
            </div>

            {/* Panel 3: Main Content */}
            <div className="flex-1 bg-neutral-50 overflow-auto p-8">
                <div className="max-w-6xl mx-auto space-y-6">
                    <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-neutral-100">
                        <h2 className="text-xl font-bold text-neutral-900">Deal Summary</h2>
                        <button className="p-2 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors">
                            <Download size={20} />
                        </button>
                    </div>

                    <div className="grid grid-cols-12 gap-6">
                        {/* Company Info - Yellow */}
                        <div className="col-span-8 bg-white rounded-xl shadow-card border border-neutral-100 p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-secondary-light/30 rounded-lg text-secondary-dark">
                                    <FileText size={20} />
                                </div>
                                <h3 className="font-bold text-lg text-neutral-900">Company information</h3>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="bg-neutral-50 p-4 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">Legal Business Name</p>
                                    <p className="font-semibold text-neutral-900">Deal ABC</p>
                                </div>
                                <div className="bg-neutral-50 p-4 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">Franchise Type</p>
                                    <p className="font-semibold text-neutral-900">The UPS Store</p>
                                </div>
                                <div className="bg-neutral-50 p-4 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">UPS Approved</p>
                                    <p className="font-semibold text-neutral-900">No</p>
                                </div>
                                <div className="bg-neutral-50 p-4 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">Number of Employees</p>
                                    <p className="font-semibold text-neutral-900">1</p>
                                </div>
                                <div className="bg-neutral-50 p-4 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">Company Founded</p>
                                    <p className="font-semibold text-neutral-900">01/2000</p>
                                </div>
                                <div className="bg-neutral-50 p-4 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">RFP Submitted By</p>
                                    <p className="font-semibold text-neutral-900">Owner or CEO</p>
                                </div>
                            </div>
                        </div>

                        {/* Loan Needs - Green */}
                        <div className="col-span-4 bg-white rounded-xl shadow-card border border-neutral-100 p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-semantic-success/10 rounded-lg text-semantic-success">
                                    <FileText size={20} />
                                </div>
                                <h3 className="font-bold text-lg text-neutral-900">Loan Needs</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-neutral-50 p-3 rounded-lg">
                                        <p className="text-xs font-medium text-neutral-500 mb-1">Requested Amount</p>
                                        <p className="font-semibold text-neutral-900">$3,500,000</p>
                                    </div>
                                    <div className="bg-neutral-50 p-3 rounded-lg">
                                        <p className="text-xs font-medium text-neutral-500 mb-1">Current stage</p>
                                        <p className="font-semibold text-neutral-900">Just Browsing</p>
                                    </div>
                                </div>
                                <div className="bg-neutral-50 p-3 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">Loan Purpose</p>
                                    <p className="font-semibold text-neutral-900">Leasehold Improvements</p>
                                </div>
                                <div className="bg-neutral-50 p-3 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">Loan Type</p>
                                    <p className="font-semibold text-neutral-900">Term Loan</p>
                                </div>
                            </div>
                        </div>

                        {/* Financial History - Purple */}
                        <div className="col-span-8 bg-white rounded-xl shadow-card border border-neutral-100 p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                                    <FileText size={20} />
                                </div>
                                <h3 className="font-bold text-lg text-neutral-900">Financial History</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-neutral-50 text-neutral-500">
                                        <tr>
                                            <th className="p-3 rounded-l-lg"></th>
                                            <th className="p-3 font-medium">2021 YTD - March</th>
                                            <th className="p-3 font-medium">2024</th>
                                            <th className="p-3 font-medium rounded-r-lg">2023</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-neutral-100">
                                        <tr>
                                            <td className="p-3 font-medium text-neutral-500">Revenue</td>
                                            <td className="p-3 font-bold text-neutral-900">$4,564,564</td>
                                            <td className="p-3 text-neutral-400">-</td>
                                            <td className="p-3 text-neutral-400">-</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Personal Guarantee - Orange */}
                        <div className="col-span-4 bg-white rounded-xl shadow-card border border-neutral-100 p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-secondary-light/30 rounded-lg text-secondary-dark">
                                    <FileText size={20} />
                                </div>
                                <h3 className="font-bold text-lg text-neutral-900">Personal Guarantee</h3>
                            </div>
                            <div className="bg-neutral-50 p-4 rounded-lg mb-4">
                                <p className="text-xs font-medium text-neutral-500 mb-1">Personal net worth (est.)</p>
                                <p className="font-semibold text-neutral-900">$21,312,321</p>
                            </div>
                            <div className="bg-neutral-50 p-4 rounded-lg">
                                <p className="text-xs font-medium text-neutral-500 mb-1">Credit Score Range</p>
                                <p className="font-semibold text-neutral-900">750-850</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
