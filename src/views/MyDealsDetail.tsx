import { ArrowLeft, FileText, Folder, CheckSquare, Download, Package } from 'lucide-react';

interface MyDealsDetailProps {
    onBack: () => void;
}

export default function MyDealsDetail({ onBack }: MyDealsDetailProps) {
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
                        <div className="w-12 h-12 rounded-lg bg-secondary-light/20 flex items-center justify-center text-secondary-dark font-bold text-sm">
                            <Package size={24} />
                        </div>
                        <div>
                            <h2 className="font-bold text-lg text-neutral-900">The Ai hub</h2>
                            <p className="text-xs text-neutral-500 leading-relaxed">Simcoe, 78, Oshawa AZ, 97639</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1 mt-4">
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
                                    <p className="font-semibold text-neutral-900">The Ai hub</p>
                                </div>
                                <div className="bg-neutral-50 p-4 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">Number of Employees</p>
                                    <p className="font-semibold text-neutral-900">50</p>
                                </div>
                                <div className="bg-neutral-50 p-4 rounded-lg col-span-2">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">Company Description</p>
                                    <p className="font-semibold text-neutral-900">None</p>
                                </div>
                                <div className="bg-neutral-50 p-4 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">Company Founded</p>
                                    <p className="font-semibold text-neutral-900">11/11/2019</p>
                                </div>
                                <div className="bg-neutral-50 p-4 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">Industry</p>
                                    <p className="font-semibold text-neutral-900">Research and Development in the Social Sciences and Humanities</p>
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
                                        <p className="font-semibold text-neutral-900">$4,100,000</p>
                                    </div>
                                    <div className="bg-neutral-50 p-3 rounded-lg">
                                        <p className="text-xs font-medium text-neutral-500 mb-1">Loan Purpose</p>
                                        <p className="font-semibold text-neutral-900">Inventory</p>
                                    </div>
                                </div>
                                <div className="bg-neutral-50 p-3 rounded-lg">
                                    <p className="text-xs font-medium text-neutral-500 mb-1">Additional Details</p>
                                    <p className="font-semibold text-neutral-900">None</p>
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
                                <p className="font-semibold text-neutral-900">$4,564,564</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
