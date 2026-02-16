'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, ShieldCheck, Lock, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Kullanıcı talebi: doruk.ranger@gmail.com / doruk356212
        setTimeout(() => {
            if (email === 'doruk.ranger@gmail.com' && password === 'doruk356212') {
                window.location.href = '/dashboard';
            } else {
                setError('Hatalı e-posta adresi veya şifre.');
                setLoading(false);
            }
        }, 1200);
    };

    return (
        <main className="min-h-screen flex items-center justify-center p-6 bg-[#0A0C10] selection:bg-blue-500/30">
            <div className="absolute inset-0 overflow-hidden -z-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-[420px] glass-admin p-10 relative overflow-hidden"
            >
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/20">
                        <ShieldCheck size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-black tracking-tighter uppercase italic">Admin Login</h1>
                    <p className="text-white/30 text-[10px] font-bold mt-2 uppercase tracking-[0.3em]">Authorized Access Only</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    {/* Email Field */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">Admin Email</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-admin pl-12"
                                placeholder="name@doesta.net"
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input-admin pl-12 pr-12"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <motion.p
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-red-400 text-[10px] font-bold uppercase tracking-widest text-center"
                        >
                            {error}
                        </motion.p>
                    )}

                    <button
                        disabled={loading}
                        className="btn-admin w-full group"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                PANELİ AÇ <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>

                    <div className="pt-6 border-t border-white/5 text-center">
                        <p className="text-[9px] text-white/20 uppercase tracking-[0.2em] leading-loose">
                            DOESTA YAZILIM TEKNOLOJİLERİ <br /> GÜVENLİ YÖNETİM MERKEZİ © 2026
                        </p>
                    </div>
                </form>
            </motion.div>
        </main>
    );
}
