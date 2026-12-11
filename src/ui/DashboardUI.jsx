import React, { useState } from 'react';
import {
    Shield, Lock, Search, Plus, LogOut, CheckCircle2, Smartphone,
    Activity, Database, FileText, UserCheck, RefreshCw, Waves, ShieldOff
} from 'lucide-react';
import WaterWaveCursor from './WaterWaveCursor';

const DashboardUI = ({
    user, message, records, logs, searchQuery, handleSearch,
    newRecord, setNewRecord, handleAddRecord, qrData, handleSetup2FA,
    setupOtp, setSetupOtp, handleEnable2FA, handleDisable2FA, handleLogout, loadDashboardData
}) => {
    const [showAllLogs, setShowAllLogs] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const securityScore = user.is2FAEnabled ? 100 : 75;
    const categories = ['All', ...new Set(records.map((r) => r.category))];
    const filteredRecords = selectedCategory === 'All'
        ? records
        : records.filter((r) => r.category === selectedCategory);

    return (
        <div className="min-h-screen flex bg-sky-50/70 text-slate-800 font-sans">
            <WaterWaveCursor isDayMode={true} />

            {/* OCEAN SIDEBAR */}
            {/* OCEAN SIDEBAR (Sticky Full-Height with Fixed Bottom Profile) */}
            <aside className="w-64 h-screen sticky top-0 bg-gradient-to-b from-[#04182e] via-[#062442] to-[#083358] text-cyan-100 flex flex-col justify-between shrink-0 overflow-y-auto">
                <div>
                    <div className="p-6 flex items-center gap-3 border-b border-cyan-900/60">
                        <div className="p-2 bg-cyan-500 rounded-lg text-slate-950">
                            <Waves className="w-5 h-5" />
                        </div>
                        <span className="text-lg font-bold text-white tracking-tight">AquaShield</span>
                    </div>

                    <nav className="p-4 space-y-1.5">
                        {[
                            { id: 'overview', label: 'Security Overview', icon: Activity },
                            { id: 'records', label: 'Knowledge Vault', icon: FileText },
                            { id: 'security', label: '2FA & Audit Logs', icon: Lock }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                                    activeTab === tab.id
                                        ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/25 translate-x-1'
                                        : 'hover:bg-white/10 text-cyan-200/75 hover:text-white'
                                }`}
                            >
                                <tab.icon className="w-4 h-4" />
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* STICKY BOTTOM USER & SIGN OUT SECTION */}
                <div className="mt-auto sticky bottom-0 p-4 border-t border-cyan-900/60 bg-[#083358]/95 backdrop-blur-md">
                    <div className="flex items-center gap-3 px-2 mb-3">
                        <div className="w-9 h-9 rounded-full bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 font-bold uppercase shrink-0">
                            {user.username[0]}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-semibold text-white truncate">{user.username}</p>
                            <p className="text-xs text-cyan-300/70 truncate">{user.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-rose-600 text-cyan-100 hover:text-white py-2.5 rounded-xl text-xs font-semibold active:scale-95 transition-all cursor-pointer"
                    >
                        <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white/80 backdrop-blur-md border-b border-sky-200/70 px-8 py-4 flex justify-between items-center">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">
                            {activeTab === 'overview' && 'Oceanic Security Operations'}
                            {activeTab === 'records' && 'Protected Knowledge Vault'}
                            {activeTab === 'security' && 'Authentication & Device Audit'}
                        </h2>
                        <p className="text-xs text-sky-700">Protected via HttpOnly JWT & CSRF Double-Submit Cookie</p>
                    </div>
                    <div className="flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 px-3.5 py-1.5 rounded-full text-xs font-semibold">
                        <CheckCircle2 className="w-4 h-4" /> OWASP Shields Active
                    </div>
                </header>

                <main className="p-8 overflow-y-auto space-y-6">
                    {message.text && (
                        <div className={`p-4 rounded-xl border text-sm font-medium ${
                            message.type === 'success' ? 'bg-teal-50 border-teal-200 text-teal-800' : 'bg-rose-50 border-rose-200 text-rose-800'
                        }`}>
                            {message.text}
                        </div>
                    )}

                    {/* KPI CARDS */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                        <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-sm hover:-translate-y-1 transition-transform duration-300">
                            <p className="text-xs font-semibold uppercase text-sky-700/70">Security Purity</p>
                            <div className="flex items-end justify-between mt-2">
                                <span className={`text-3xl font-extrabold ${securityScore === 100 ? 'text-teal-600' : 'text-amber-500'}`}>
                                    {securityScore}%
                                </span>
                                <Shield className="w-6 h-6 text-sky-500" />
                            </div>
                        </div>

                        {/* 2FA STATUS KPI CARD WITH QUICK TURN OFF BUTTON */}
                        <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-sm hover:-translate-y-1 transition-transform duration-300">
                            <p className="text-xs font-semibold uppercase text-sky-700/70">2FA Status</p>
                            <div className="flex items-center justify-between mt-2">
                                <span className="text-xl font-bold text-slate-800">{user.is2FAEnabled ? 'Protected' : 'Disabled'}</span>
                                {user.is2FAEnabled ? (
                                    <button
                                        onClick={handleDisable2FA}
                                        className="text-xs bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer"
                                    >
                                        Turn Off
                                    </button>
                                ) : (
                                    <Smartphone className="w-6 h-6 text-amber-500" />
                                )}
                            </div>
                        </div>

                        <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-sm hover:-translate-y-1 transition-transform duration-300">
                            <p className="text-xs font-semibold uppercase text-sky-700/70">Vault Records</p>
                            <div className="flex items-end justify-between mt-2">
                                <span className="text-3xl font-extrabold text-slate-800">{records.length}</span>
                                <Database className="w-6 h-6 text-cyan-500" />
                            </div>
                        </div>

                        <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-sm hover:-translate-y-1 transition-transform duration-300">
                            <p className="text-xs font-semibold uppercase text-sky-700/70">Logged Events</p>
                            <div className="flex items-end justify-between mt-2">
                                <span className="text-3xl font-extrabold text-slate-800">{logs.length}</span>
                                <UserCheck className="w-6 h-6 text-teal-500" />
                            </div>
                        </div>
                    </div>

                    {/* RECORDS VAULT */}
                    {(activeTab === 'overview' || activeTab === 'records') && (
                        <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-sm">
                            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-5">
                                <div>
                                    <h3 className="text-base font-bold text-slate-900">Security Knowledge Vault</h3>
                                    <p className="text-xs text-slate-500">Live parameterized search (immune to SQL Injection & XSS)</p>
                                </div>
                                <div className="relative w-full md:w-80">
                                    <Search className="w-4 h-4 text-sky-500 absolute left-3.5 top-3" />
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={handleSearch}
                                        placeholder="Search or test SQLi (' OR '1'='1)..."
                                        className="w-full pl-10 pr-4 py-2 bg-sky-50/60 border border-sky-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                                            selectedCategory === cat ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-800 hover:bg-sky-100'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>

                            <div className="overflow-x-auto rounded-xl border border-sky-100">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-sky-50/80 text-xs uppercase text-sky-800 border-b border-sky-100">
                                            <th className="py-3.5 px-4">Title</th>
                                            <th className="py-3.5 px-4">Category</th>
                                            <th className="py-3.5 px-4">Description</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-sky-50 text-sm">
                                        {filteredRecords.map((rec) => (
                                            <tr key={rec.id} className="hover:bg-sky-50/50 transition">
                                                <td className="py-3.5 px-4 font-semibold text-slate-900">{rec.title}</td>
                                                <td className="py-3.5 px-4">
                                                    <span className="bg-cyan-50 text-cyan-800 border border-cyan-200/60 px-2.5 py-1 rounded-md text-xs font-semibold">
                                                        {rec.category}
                                                    </span>
                                                </td>
                                                <td className="py-3.5 px-4 text-slate-600" dangerouslySetInnerHTML={{ __html: rec.description }} />
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <form onSubmit={handleAddRecord} className="mt-5 pt-5 border-t border-sky-100 grid grid-cols-1 md:grid-cols-4 gap-3">
                                <input
                                    type="text"
                                    required
                                    placeholder="Record Title"
                                    value={newRecord.title}
                                    onChange={(e) => setNewRecord({ ...newRecord, title: e.target.value })}
                                    className="px-3.5 py-2.5 bg-sky-50/50 border border-sky-200 rounded-xl text-sm focus:bg-white focus:border-sky-500 focus:outline-none transition"
                                />
                                <input
                                    type="text"
                                    required
                                    placeholder="Category"
                                    value={newRecord.category}
                                    onChange={(e) => setNewRecord({ ...newRecord, category: e.target.value })}
                                    className="px-3.5 py-2.5 bg-sky-50/50 border border-sky-200 rounded-xl text-sm focus:bg-white focus:border-sky-500 focus:outline-none transition"
                                />
                                <input
                                    type="text"
                                    placeholder="Description (XSS Sanitized)"
                                    value={newRecord.description}
                                    onChange={(e) => setNewRecord({ ...newRecord, description: e.target.value })}
                                    className="px-3.5 py-2.5 bg-sky-50/50 border border-sky-200 rounded-xl text-sm focus:bg-white focus:border-sky-500 focus:outline-none transition"
                                />
                                <button
                                    type="submit"
                                    className="bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 text-white font-semibold py-2.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
                                >
                                    <Plus className="w-4 h-4" /> Add Record
                                </button>
                            </form>
                        </div>
                    )}

                    {/* 2FA & DEVICE AUDIT LOGS */}
                    {(activeTab === 'overview' || activeTab === 'security') && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-sm">
                                <h3 className="text-base font-bold text-slate-900 mb-1">Two-Factor Authentication</h3>
                                <p className="text-xs text-slate-500 mb-4">Add an extra layer of TOTP security.</p>

                                {user.is2FAEnabled ? (
                                    <div className="space-y-3">
                                        <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl text-teal-800 text-sm flex items-center gap-3">
                                            <CheckCircle2 className="w-5 h-5 shrink-0" />
                                            <span>2FA is active on your account.</span>
                                        </div>
                                        <button
                                            onClick={handleDisable2FA}
                                            className="w-full flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold py-2.5 rounded-xl text-xs shadow active:scale-95 transition cursor-pointer"
                                        >
                                            <ShieldOff className="w-4 h-4" /> Disable 2-Step Verification
                                        </button>
                                    </div>
                                ) : !qrData ? (
                                    <button
                                        onClick={handleSetup2FA}
                                        className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-2.5 rounded-xl text-sm shadow active:scale-95 transition cursor-pointer"
                                    >
                                        Configure Google Authenticator
                                    </button>
                                ) : (
                                    <div className="text-center space-y-3 bg-sky-50 p-4 rounded-xl border border-sky-200">
                                        <img src={qrData.qrCodeUrl} alt="2FA QR" className="mx-auto w-36 h-36 bg-white p-2 rounded-lg shadow-sm" />
                                        <form onSubmit={handleEnable2FA} className="flex gap-2">
                                            <input
                                                type="text"
                                                maxLength="6"
                                                required
                                                placeholder="6-digit OTP"
                                                onChange={(e) => setSetupOtp(e.target.value)}
                                                className="w-full px-3 py-2 border border-sky-300 rounded-lg text-center font-mono text-sm"
                                            />
                                            <button type="submit" className="bg-teal-600 text-white px-4 py-2 rounded-lg text-xs font-bold cursor-pointer">
                                                Verify
                                            </button>
                                        </form>
                                    </div>
                                )}
                            </div>

                            <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-sky-100 shadow-sm">
                                <div className="flex justify-between items-center mb-4">
                                    <div>
                                        <h3 className="text-base font-bold text-slate-900">Device & Login Audit Trail</h3>
                                        <p className="text-xs text-slate-500">Real-time tracking of login attempts & device fingerprints</p>
                                    </div>
                                    <button onClick={() => loadDashboardData(searchQuery)} className="p-2 text-sky-500 hover:text-sky-700 transition cursor-pointer">
                                        <RefreshCw className="w-4 h-4" />
                                    </button>
                                </div>

                                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-sky-100 shadow-sm flex flex-col">
                                <div className="flex justify-between items-center mb-4">
                                    <div>
                                        <h3 className="text-base font-bold text-slate-900">Device & Login Audit Trail</h3>
                                        <p className="text-xs text-slate-500">
                                            {showAllLogs
                                                ? `Showing all ${logs.length} events (Scroll inside list)`
                                                : `Showing latest ${Math.min(5, logs.length)} of ${logs.length} events`}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {logs.length > 5 && (
                                            <button
                                                onClick={() => setShowAllLogs(!showAllLogs)}
                                                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-50 hover:bg-sky-600 text-sky-700 hover:text-white border border-sky-200 transition cursor-pointer"
                                            >
                                                {showAllLogs ? 'Show Less' : `Show All (${logs.length})`}
                                            </button>
                                        )}
                                        <button
                                            onClick={() => loadDashboardData(searchQuery)}
                                            className="p-2 text-sky-500 hover:text-sky-700 transition cursor-pointer"
                                            title="Refresh Logs"
                                        >
                                            <RefreshCw className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Show All চাপলে নির্দিষ্ট উচ্চতায় (max-h-72) ভেতরে স্ক্রল হবে এবং হেডার স্টিকি থাকবে */}
                                <div className={`overflow-x-auto rounded-xl border border-sky-100 ${showAllLogs ? 'max-h-72 overflow-y-auto' : ''}`}>
                                    <table className="w-full text-left border-collapse">
                                        <thead className="sticky top-0 z-10 bg-sky-50 shadow-xs">
                                            <tr className="text-xs uppercase text-sky-800 border-b border-sky-100">
                                                <th className="py-3 px-4">Device / Browser</th>
                                                <th className="py-3 px-4">IP Address</th>
                                                <th className="py-3 px-4">Status</th>
                                                <th className="py-3 px-4">Time</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-sky-50 text-xs">
                                            {(showAllLogs ? logs : logs.slice(0, 5)).map((log, idx) => (
                                                <tr key={idx} className="hover:bg-sky-50/50 transition">
                                                    <td className="py-3 px-4 font-semibold text-slate-800">{log.device_info}</td>
                                                    <td className="py-3 px-4 font-mono text-slate-500">{log.ip_address}</td>
                                                    <td className="py-3 px-4">
                                                        <span className={`px-2 py-0.5 rounded-full font-bold ${
                                                            log.status === 'SUCCESS' ? 'bg-teal-100 text-teal-700' : 'bg-rose-100 text-rose-700'
                                                        }`}>
                                                            {log.status}
                                                        </span>
                                                    </td>
                                                    <td className="py-3 px-4 text-slate-500">{new Date(log.login_time).toLocaleString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default DashboardUI;