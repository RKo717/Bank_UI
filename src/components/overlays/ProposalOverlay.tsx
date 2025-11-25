import { ChevronsRight } from 'lucide-react';
import { clsx } from 'clsx';

interface ProposalOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ProposalOverlay({ isOpen, onClose }: ProposalOverlayProps) {
    return (
        <>
            {/* Backdrop */}
            <div
                className={clsx(
                    "fixed inset-0 bg-neutral-900/50 backdrop-blur-sm z-50 transition-opacity duration-300",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
            />

            {/* Drawer */}
            <div
                className={clsx(
                    "fixed top-0 right-0 h-full w-[600px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col",
                    isOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                {/* Header */}
                <div className="p-6 border-b border-neutral-100 flex items-center gap-4">
                    <button onClick={onClose} className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
                        <ChevronsRight size={24} className="text-neutral-500" />
                    </button>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-neutral-900 flex items-center justify-center text-white font-bold text-xs">
                            UPS
                        </div>
                        <div>
                            <h2 className="font-bold text-lg text-neutral-900">Deal ABC</h2>
                        </div>
                        <span className="bg-neutral-100 text-neutral-600 text-xs font-medium px-2 py-1 rounded-md">
                            Requested Amount $3,500,000
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-neutral-700">What is the proposed loan amount? ($)</label>
                        <input type="text" placeholder="Add amount here" className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-neutral-700">What type of loan will you provide?</label>
                        <select className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all bg-white">
                            <option>Please select</option>
                            <option>Term Loan</option>
                            <option>Line of Credit</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-700">When is the maturity?</label>
                            <input type="text" placeholder="Enter time" className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-700">&nbsp;</label>
                            <select className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all bg-white">
                                <option>Select timeframe</option>
                                <option>Years</option>
                                <option>Months</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-neutral-700">What pricing benchmark will you use?</label>
                        <select className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all bg-white">
                            <option>Please select</option>
                            <option>WSJ Prime</option>
                            <option>SOFR</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-neutral-700">Please input a % range for your margin</label>
                        <div className="flex items-center gap-4">
                            <div className="relative flex-1">
                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all text-center" />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400">%</span>
                            </div>
                            <span className="font-medium text-neutral-500">To</span>
                            <div className="relative flex-1">
                                <input type="text" className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all text-center" />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400">%</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-medium text-neutral-700">Do you require a Personal Guarantee on this loan?</label>
                        <div className="space-y-2">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="radio" name="pg" className="w-5 h-5 text-primary-main focus:ring-primary-main border-neutral-300" />
                                <span className="text-neutral-700">No, not at this time.</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="radio" name="pg" className="w-5 h-5 text-primary-main focus:ring-primary-main border-neutral-300" />
                                <span className="text-neutral-700">Yes, let's include personal guarantee.</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="radio" name="pg" className="w-5 h-5 text-primary-main focus:ring-primary-main border-neutral-300" />
                                <span className="text-neutral-700">TBD based on diligence</span>
                            </label>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-neutral-700">What else would you like the borrower to know about the proposed indicative terms? (Optional)</label>
                        <p className="text-xs text-neutral-500">*Please do not provide contact information at this time</p>
                        <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all resize-none"></textarea>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-neutral-100 bg-neutral-50">
                    <button className="w-full btn-primary bg-primary-dark hover:bg-primary-main">Create response</button>
                </div>
            </div>
        </>
    );
}
