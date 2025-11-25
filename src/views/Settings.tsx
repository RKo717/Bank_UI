export default function Settings() {
    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <h1 className="text-2xl font-bold text-neutral-900">Settings</h1>

            <div className="bg-white rounded-xl shadow-card border border-neutral-100 p-8 space-y-8">
                {/* Section 1: User Profile */}
                <section className="space-y-4">
                    <h2 className="text-lg font-bold text-neutral-900 border-b border-neutral-100 pb-2">User Profile</h2>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-700">First Name</label>
                            <input type="text" defaultValue="John" className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-700">Last Name</label>
                            <input type="text" defaultValue="Doe" className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-700">Email Address</label>
                            <input type="email" defaultValue="john.doe@example.com" className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-neutral-700">Job Title</label>
                            <input type="text" defaultValue="Lender" className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-main/20 focus:border-primary-main transition-all" />
                        </div>
                    </div>
                </section>

                {/* Section 2: Notification Preferences */}
                <section className="space-y-4">
                    <h2 className="text-lg font-bold text-neutral-900 border-b border-neutral-100 pb-2">Notification Preferences</h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-neutral-900">New Deal Alerts</p>
                                <p className="text-sm text-neutral-500">Receive notifications when new deals match your criteria</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-main/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-main"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-neutral-900">Proposal Updates</p>
                                <p className="text-sm text-neutral-500">Get notified when a borrower responds to your proposal</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" defaultChecked />
                                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-main/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-main"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-neutral-900">Daily Digest</p>
                                <p className="text-sm text-neutral-500">Receive a daily summary of activity</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" />
                                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-main/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-main"></div>
                            </label>
                        </div>
                    </div>
                </section>

                {/* Section 3: Security */}
                <section className="space-y-4">
                    <h2 className="text-lg font-bold text-neutral-900 border-b border-neutral-100 pb-2">Security</h2>
                    <div className="flex gap-4">
                        <button className="btn-secondary">Change Password</button>
                        <button className="btn-secondary">Two-Factor Authentication</button>
                    </div>
                </section>

                <div className="pt-4 border-t border-neutral-100 flex justify-end">
                    <button className="btn-primary">Save Changes</button>
                </div>
            </div>
        </div>
    );
}
