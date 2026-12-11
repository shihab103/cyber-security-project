import React, { useState } from 'react';
import {
    Key, Eye, EyeOff, AlertTriangle, Smartphone,
    Database, ShieldAlert, ArrowRight, Waves, Droplets
} from 'lucide-react';
import WaterWaveCursor from './WaterWaveCursor';
import { validatePasswordStrength } from '../security/authService';

const AuthPortal = ({
    view, setView, message, loading, formData, setFormData,
    otp, setOtp, handleLogin, handleRegister, handleVerify2FA,
    handleForgot, handleReset
}) => {
    const [showPassword, setShowPassword] = useState(false);
    const isDayMode = view === 'register';
    const strength = validatePasswordStrength(formData.password);

    return (
        <div
            className={`min-h-screen relative overflow-hidden transition-colors duration-1000 ease-in-out flex items-center justify-center p-4 sm:p-8 ${
                isDayMode
                    ? 'bg-gradient-to-br from-cyan-100 via-sky-200 to-teal-100 text-slate-900'
                    : 'bg-gradient-to-br from-[#020c1b] via-[#061e38] to-[#041426] text-cyan-50'
            }`}
        >
            <WaterWaveCursor isDayMode={isDayMode} />

            {/* Floating Water Bubbles */}
            {[
                { left: '10%', size: 'w-6 h-6', dur: '9s', delay: '0s' },
                { left: '25%', size: 'w-10 h-10', dur: '13s', delay: '2s' },
                { left: '48%', size: 'w-5 h-5', dur: '8s', delay: '4s' },
                { left: '70%', size: 'w-12 h-12', dur: '15s', delay: '1s' },
                { left: '85%', size: 'w-7 h-7', dur: '11s', delay: '3s' }
            ].map((b, i) => (
                <div
                    key={i}
                    className={`bubble border ${b.size} ${
                        isDayMode ? 'bg-white/40 border-white/70' : 'bg-cyan-400/10 border-cyan-300/20'
                    }`}
                    style={{ left: b.left, animationDuration: b.dur, animationDelay: b.delay }}
                />
            ))}

            <div
                className={`absolute w-[520px] h-[520px] rounded-full blur-3xl transition-all duration-1000 pointer-events-none ${
                    isDayMode ? 'bg-sky-300/45 -top-24 -left-24' : 'bg-cyan-600/20 -bottom-28 -right-24'
                }`}
            />

            {/* MAIN GLASS CONTAINER */}
            <div
                className={`relative w-full max-w-5xl min-h-[610px] rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row transition-all duration-1000 border ${
                    isDayMode
                        ? 'bg-white/75 backdrop-blur-xl border-sky-200 shadow-sky-900/15'
                        : 'bg-[#07192f]/80 backdrop-blur-xl border-cyan-900/50 shadow-black/70'
                }`}
            >
                {/* FORM PANEL (Sign In = Left | Create Account = Slides Right) */}
                <div
                    className={`w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center transition-all duration-700 ease-in-out z-10 ${
                        isDayMode ? 'lg:translate-x-full' : 'lg:translate-x-0'
                    }`}
                >
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2.5">
                            <div className={`p-2 rounded-xl transition-colors duration-700 shadow-md ${
                                isDayMode ? 'bg-sky-500 text-white' : 'bg-cyan-600 text-white'
                            }`}>
                                <Waves className="w-5 h-5" />
                            </div>
                            <span className="font-bold text-lg tracking-tight">AquaShield</span>
                        </div>

                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all duration-700 ${
                            isDayMode
                                ? 'bg-sky-100 text-sky-800 border border-sky-300'
                                : 'bg-cyan-950/80 text-cyan-300 border border-cyan-800'
                        }`}>
                            <Droplets className="w-3.5 h-3.5 animate-bounce" />
                            <span>{isDayMode ? 'Lagoon Day Mode' : 'Deep Ocean Night'}</span>
                        </div>
                    </div>

                    {message.text && (
                        <div className={`mb-5 p-3.5 rounded-xl border text-xs font-medium flex items-start gap-2.5 ${
                            message.type === 'success' ? 'bg-teal-500/15 border-teal-500/40 text-teal-400' :
                            message.type === 'error' ? 'bg-rose-500/15 border-rose-500/40 text-rose-400' :
                            'bg-sky-500/15 border-sky-500/40 text-sky-400'
                        }`}>
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{message.text}</span>
                        </div>
                    )}

                    {/* LOGIN */}
                    {view === 'login' && (
                        <div>
                            <h2 className="text-3xl font-extrabold text-white">Dive In</h2>
                            <p className="text-sm text-cyan-200/70 mt-1 mb-6">Access your fluid-encrypted security vault.</p>

                            <form onSubmit={handleLogin} className="space-y-4">
                                <div className="group">
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-cyan-300/80 mb-1.5 group-focus-within:text-cyan-300 transition-colors">
                                        Username
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter your username"
                                        className="w-full px-4 py-3 bg-[#0a2342]/80 border border-cyan-800/60 rounded-xl text-sm text-white placeholder-cyan-700 focus:bg-[#0d2d54] focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 focus:-translate-y-0.5 transition-all duration-300"
                                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                    />
                                </div>

                                <div className="group">
                                    <div className="flex justify-between items-center mb-1.5">
                                        <label className="text-xs font-semibold uppercase tracking-wider text-cyan-300/80 group-focus-within:text-cyan-300 transition-colors">
                                            Password
                                        </label>
                                        <button type="button" onClick={() => setView('forgot')} className="text-xs font-semibold text-cyan-400 hover:text-cyan-200 transition">
                                            Forgot password?
                                        </button>
                                    </div>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            placeholder="••••••••"
                                            className="w-full px-4 py-3 bg-[#0a2342]/80 border border-cyan-800/60 rounded-xl text-sm text-white placeholder-cyan-700 focus:bg-[#0d2d54] focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25 focus:-translate-y-0.5 transition-all duration-300 pr-11"
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3.5 top-3.5 text-cyan-500 hover:text-cyan-300 transition"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="relative overflow-hidden group w-full bg-gradient-to-r from-cyan-600 via-sky-500 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer mt-2"
                                >
                                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
                                    <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>

                            <p className="mt-6 text-center text-sm text-cyan-200/70">
                                New to AquaShield?{' '}
                                <button
                                    onClick={() => setView('register')}
                                    className="font-bold text-sky-300 hover:text-white underline decoration-sky-400/60 underline-offset-4 transition cursor-pointer"
                                >
                                    Create New Account →
                                </button>
                            </p>
                        </div>
                    )}

                    {/* REGISTER */}
                    {view === 'register' && (
                        <div>
                            <h2 className="text-3xl font-extrabold text-slate-900">Create Account</h2>
                            <p className="text-sm text-sky-800/80 mt-1 mb-5">Crystal-clear security powered by salted Bcrypt hashing.</p>

                            <form onSubmit={handleRegister} className="space-y-3.5">
                                <div className="group">
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-sky-800 mb-1">Username</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. shihab_ocean"
                                        className="w-full px-4 py-2.5 bg-white/90 border border-sky-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-500/15 focus:-translate-y-0.5 transition-all duration-300"
                                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                    />
                                </div>

                                <div className="group">
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-sky-800 mb-1">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="you@example.com"
                                        className="w-full px-4 py-2.5 bg-white/90 border border-sky-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-500/15 focus:-translate-y-0.5 transition-all duration-300"
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>

                                <div className="group">
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-sky-800 mb-1">Strong Password</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            placeholder="Min 8 chars, A-Z, 0-9, @$!%*?&#"
                                            className="w-full px-4 py-2.5 bg-white/90 border border-sky-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-4 focus:ring-sky-500/15 focus:-translate-y-0.5 transition-all duration-300 pr-11"
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3.5 top-3 text-slate-400 hover:text-sky-600 transition"
                                        >
                                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>

                                    {formData.password && (
                                        <div className="mt-2">
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="text-slate-600">Purity / Strength</span>
                                                <span className={`font-bold ${strength.text}`}>{strength.label}</span>
                                            </div>
                                            <div className="w-full h-1.5 bg-sky-100 rounded-full overflow-hidden">
                                                <div className={`h-full transition-all duration-500 ${strength.color}`} style={{ width: `${strength.score}%` }} />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="relative overflow-hidden group w-full bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white font-semibold py-3 rounded-xl shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer mt-2"
                                >
                                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/35 to-transparent -translate-x-full group-hover:animate-shimmer" />
                                    <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>

                            <p className="mt-5 text-center text-sm text-sky-900">
                                Already have an account?{' '}
                                <button
                                    onClick={() => setView('login')}
                                    className="font-bold text-sky-700 hover:text-sky-950 underline underline-offset-4 transition cursor-pointer"
                                >
                                    ← Back to Sign In
                                </button>
                            </p>
                        </div>
                    )}

                    {/* 2FA VERIFY */}
                    {view === '2fa' && (
                        <div className="text-center space-y-4">
                            <div className="w-14 h-14 bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 rounded-2xl flex items-center justify-center mx-auto">
                                <Smartphone className="w-7 h-7 animate-bounce" />
                            </div>
                            <h2 className="text-2xl font-bold text-white">2-Step Verification</h2>
                            <p className="text-xs text-cyan-200/70">Enter the 6-digit code from Google Authenticator</p>
                            <form onSubmit={handleVerify2FA} className="space-y-4">
                                <input
                                    type="text"
                                    maxLength="6"
                                    required
                                    placeholder="000000"
                                    className="w-full text-center tracking-[0.4em] text-2xl font-mono py-3 bg-[#0a2342] border border-cyan-700 text-white rounded-xl focus:outline-none focus:border-cyan-400 transition"
                                    onChange={(e) => setOtp(e.target.value)}
                                />
                                <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-3 rounded-xl shadow-lg active:scale-95 transition">
                                    Verify & Enter
                                </button>
                            </form>
                        </div>
                    )}

                    {/* FORGOT & RESET PASSWORD */}
                    {(view === 'forgot' || view === 'reset') && (
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-white">{view === 'forgot' ? 'Recover Account' : 'Set New Password'}</h2>
                            <p className="text-xs text-cyan-200/70">
                                {view === 'forgot' ? 'Enter your registered email to receive a reset token.' : 'Paste your recovery token and set a new strong password.'}
                            </p>
                            <form onSubmit={view === 'forgot' ? handleForgot : handleReset} className="space-y-4">
                                {view === 'forgot' ? (
                                    <input
                                        type="email"
                                        required
                                        placeholder="Registered email"
                                        className="w-full px-4 py-3 bg-[#0a2342] border border-cyan-800 rounded-xl text-sm text-white focus:border-cyan-400 focus:outline-none"
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                ) : (
                                    <>
                                        <input
                                            type="text"
                                            required
                                            value={formData.token}
                                            placeholder="Reset Token"
                                            className="w-full px-4 py-3 bg-[#0a2342] border border-cyan-800 rounded-xl text-xs font-mono text-cyan-300"
                                            onChange={(e) => setFormData({ ...formData, token: e.target.value })}
                                        />
                                        <input
                                            type="password"
                                            required
                                            placeholder="New Strong Password"
                                            className="w-full px-4 py-3 bg-[#0a2342] border border-cyan-800 rounded-xl text-sm text-white"
                                            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                                        />
                                    </>
                                )}
                                <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-3 rounded-xl transition">
                                    {view === 'forgot' ? 'Send Recovery Token' : 'Update Password'}
                                </button>
                            </form>
                            <button onClick={() => setView('login')} className="w-full text-center text-xs text-cyan-300/70 hover:text-white pt-2">
                                ← Back to Sign In
                            </button>
                        </div>
                    )}
                </div>

                {/* VISUAL BANNER PANEL */}
                <div
                    className={`hidden lg:flex lg:w-1/2 p-12 flex-col justify-between relative overflow-hidden transition-all duration-700 ease-in-out ${
                        isDayMode
                            ? 'lg:-translate-x-full bg-gradient-to-br from-sky-400 via-cyan-400 to-teal-300 text-slate-900'
                            : 'lg:translate-x-0 bg-gradient-to-br from-[#062846] via-[#04182e] to-[#083358] text-white'
                    }`}
                >
                    <div className="flex justify-between items-center relative z-10">
                        <span className={`text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full backdrop-blur-md ${
                            isDayMode ? 'bg-white/50 text-sky-950' : 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/20'
                        }`}>
                            {isDayMode ? '🌊 Crystal Lagoon' : '🌌 Abyssal Shield'}
                        </span>
                        <div className={`p-3 rounded-2xl transition-all duration-1000 ${
                            isDayMode ? 'bg-white/50 text-sky-700 rotate-180' : 'bg-cyan-500/15 text-cyan-300 rotate-0'
                        }`}>
                            <Waves className="w-7 h-7" />
                        </div>
                    </div>

                    <div className="space-y-4 my-auto relative z-10">
                        <h3 className="text-3xl font-extrabold leading-snug transition-all duration-700">
                            {isDayMode ? 'Fluid, Transparent & Unbreakable Security' : 'Deep-Layer Defense Against Cyber Threats'}
                        </h3>
                        <p className={`text-sm leading-relaxed transition-colors duration-700 ${
                            isDayMode ? 'text-sky-950/90 font-medium' : 'text-cyan-100/75'
                        }`}>
                            {isDayMode
                                ? 'Move your cursor to ripple the water. Register with salted Bcrypt hashing and real-time password strength analysis.'
                                : 'Click or glide across the ocean surface. Protected against Brute-Force lockouts, SQL Injection, XSS, and CSRF attacks.'}
                        </p>

                        <div className="grid grid-cols-2 gap-3 pt-4">
                            {[
                                { icon: Key, label: 'Bcrypt 12-Round Hash' },
                                { icon: Smartphone, label: 'TOTP 2FA Enabled' },
                                { icon: Database, label: 'SQLi Parameterized' },
                                { icon: ShieldAlert, label: 'CSRF & XSS Guard' }
                            ].map((item, idx) => (
                                <div
                                    key={idx}
                                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold backdrop-blur-sm transition-all duration-700 ${
                                        isDayMode
                                            ? 'bg-white/55 text-sky-950 border border-white/70'
                                            : 'bg-cyan-950/50 text-cyan-100 border border-cyan-500/20'
                                    }`}
                                >
                                    <item.icon className={`w-4 h-4 shrink-0 ${isDayMode ? 'text-sky-700' : 'text-cyan-400'}`} />
                                    <span>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={`text-xs font-semibold flex items-center gap-2 relative z-10 ${
                        isDayMode ? 'text-sky-950' : 'text-cyan-300/80'
                    }`}>
                        <span className={`w-2 h-2 rounded-full animate-ping ${isDayMode ? 'bg-teal-700' : 'bg-cyan-400'}`} />
                        {isDayMode ? 'Lagoon Onboarding Ready' : 'Deep Ocean Firewall Active'}
                    </div>

                    <svg className="absolute bottom-0 left-0 w-full opacity-25 pointer-events-none" viewBox="0 0 1440 320">
                        <path
                            fill={isDayMode ? '#ffffff' : '#22d3ee'}
                            d="M0,192L48,197.3C96,203,192,213,288,197.3C384,181,480,139,576,138.7C672,139,768,181,864,197.3C960,213,1056,203,1152,181.3C1248,160,1344,128,1392,112L1440,96L1440,320L0,320Z"
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default AuthPortal;