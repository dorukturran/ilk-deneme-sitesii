'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlassCard from '@/components/ui/GlassCard';
import GradientButton from '@/components/ui/GradientButton';
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({ Name: '', Email: '', Phone: '', Subject: '', Message: '' });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        try {
            // Note: Added Phone to the form state but backend might need update to accept it if strictly typed.
            // Sending generic message payload.
            const res = await fetch('http://localhost:5280/api/messages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                setStatus('success');
                setFormData({ Name: '', Email: '', Phone: '', Subject: '', Message: '' });
                setTimeout(() => setStatus('idle'), 3000);
            }
            else setStatus('error');
        } catch { setStatus('error'); }
    };

    const inputWrapperCls = "group relative";
    const inputCls = "w-full bg-[#161822]/50 border border-[#2a2f45] rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-white placeholder-gray-500 text-sm hover:border-[#3b415e] backdrop-blur-sm";
    const labelCls = "block text-xs font-semibold uppercase tracking-wider mb-2 text-gray-400 group-focus-within:text-blue-400 transition-colors";

    return (
        <main className="min-h-screen relative overflow-hidden group/main">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none" />
            <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[20%] left-[-100px] w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10">
                <Navbar />

                {/* 1. Hero Section */}
                <section className="pt-40 pb-20 px-6 text-center">
                    <div className="max-w-3xl mx-auto">
                        <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold tracking-wider uppercase mb-6 border border-blue-500/20">
                            Hadi Konuşalım
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight">
                            Bizimle <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">İletişime Geçin</span>
                        </h1>
                        <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                            Projeleriniz, sorularınız veya iş birliği teklifleriniz için buradayız.
                            Hayalinizdeki dijital deneyimi birlikte inşa edelim.
                        </p>
                    </div>
                </section>

                {/* 2. Main Content (2-Column) */}
                <section className="px-6 pb-20 max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

                        {/* Left Column: Contact Info */}
                        <div className="lg:col-span-5 space-y-12">
                            {/* Info Cards */}
                            <div className="space-y-6">
                                <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#161822]/30 border border-[#2a2f45] hover:bg-[#161822]/50 transition-colors group">
                                    <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue-500/20 transition-colors">
                                        <MapPin className="text-blue-400" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold text-lg mb-1">Merkez Ofis</h3>
                                        <p className="text-gray-400 leading-relaxed">
                                            DOESTA Yazılım A.Ş.<br />
                                            Alanya Teknokent, No: 12<br />
                                            Antalya, Türkiye
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#161822]/30 border border-[#2a2f45] hover:bg-[#161822]/50 transition-colors group">
                                    <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-purple-500/20 transition-colors">
                                        <Mail className="text-purple-400" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold text-lg mb-1">E-posta</h3>
                                        <p className="text-gray-400 mb-2">Bize her zaman yazabilirsiniz</p>
                                        <a href="mailto:iletisim@doesta.net" className="text-white hover:text-purple-400 transition-colors text-lg font-medium">iletisim@doesta.net</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#161822]/30 border border-[#2a2f45] hover:bg-[#161822]/50 transition-colors group">
                                    <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                                        <Phone className="text-emerald-400" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold text-lg mb-1">Telefon</h3>
                                        <p className="text-gray-400 mb-2">Hafta içi 09:00 - 18:00</p>
                                        <a href="tel:+905511083014" className="text-white hover:text-emerald-400 transition-colors text-lg font-medium">+90 551 108 3014</a>
                                    </div>
                                </div>
                            </div>

                            {/* Social Media */}
                            <div className="pt-6 border-t border-[#2a2f45]">
                                <h4 className="text-gray-400 text-sm font-medium mb-4 uppercase tracking-wider">Sosyal Medya</h4>
                                <div className="flex gap-4">
                                    {[
                                        { icon: Linkedin, href: "#" },
                                        { icon: Twitter, href: "#" },
                                        { icon: Instagram, href: "#" },
                                        { icon: Facebook, href: "#" }
                                    ].map((item, i) => (
                                        <a key={i} href={item.href} className="w-10 h-10 rounded-lg bg-[#161822] border border-[#2a2f45] flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all">
                                            <item.icon size={20} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Contact Form */}
                        <div className="lg:col-span-7">
                            <GlassCard className="p-8 md:p-10 border-[#2a2f45] bg-[#161822]/40 backdrop-blur-md">
                                <h2 className="text-2xl font-bold text-white mb-2">Mesaj Gönderin</h2>
                                <p className="text-gray-400 text-sm mb-8">Formu doldurun, en kısa sürede size dönüş yapalım.</p>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className={inputWrapperCls}>
                                            <label className={labelCls}>Ad Soyad</label>
                                            <input
                                                type="text"
                                                required
                                                className={inputCls}
                                                placeholder="Adınız Soyadınız"
                                                value={formData.Name}
                                                onChange={e => setFormData({ ...formData, Name: e.target.value })}
                                            />
                                        </div>
                                        <div className={inputWrapperCls}>
                                            <label className={labelCls}>Telefon</label>
                                            <input
                                                type="tel"
                                                className={inputCls}
                                                placeholder="0555 123 45 67"
                                                value={formData.Phone}
                                                onChange={e => setFormData({ ...formData, Phone: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className={inputWrapperCls}>
                                        <label className={labelCls}>E-posta Adresi</label>
                                        <input
                                            type="email"
                                            required
                                            className={inputCls}
                                            placeholder="ornek@sirket.com"
                                            value={formData.Email}
                                            onChange={e => setFormData({ ...formData, Email: e.target.value })}
                                        />
                                    </div>

                                    <div className={inputWrapperCls}>
                                        <label className={labelCls}>Konu</label>
                                        <input
                                            type="text"
                                            required
                                            className={inputCls}
                                            placeholder="Proje Teklifi, Destek vb."
                                            value={formData.Subject}
                                            onChange={e => setFormData({ ...formData, Subject: e.target.value })}
                                        />
                                    </div>

                                    <div className={inputWrapperCls}>
                                        <label className={labelCls}>Mesajınız</label>
                                        <textarea
                                            rows={5}
                                            required
                                            className={inputCls}
                                            placeholder="Projenizden bahsedin..."
                                            value={formData.Message}
                                            onChange={e => setFormData({ ...formData, Message: e.target.value })}
                                        />
                                    </div>

                                    <GradientButton
                                        type="submit"
                                        className="w-full py-4 text-base font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
                                        disabled={status === 'loading'}
                                    >
                                        {status === 'loading' ? 'Gönderiliyor...' : 'Mesajı Gönder'}
                                        <Send size={18} className="ml-2" />
                                    </GradientButton>

                                    {status === 'success' && (
                                        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-center text-sm font-medium animate-in fade-in slide-in-from-bottom-2">
                                            Mesajınız başarıyla iletildi! En kısa sürede dönüş yapacağız.
                                        </div>
                                    )}
                                    {status === 'error' && (
                                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-center text-sm font-medium animate-in fade-in slide-in-from-bottom-2">
                                            Bir hata oluştu. Lütfen bilgilerinizi kontrol edip tekrar deneyin.
                                        </div>
                                    )}
                                </form>
                            </GlassCard>
                        </div>
                    </div>
                </section>

                {/* 3. Map Section */}
                <section className="w-full h-[450px] relative filter grayscale hover:grayscale-0 transition-all duration-700 bg-[#161822]">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102148.88725895007!2d31.916726880295874!3d36.54929388832047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14dca27c733604eb%3A0x6b490424567e7168!2sAlanya%2C%20Antalya!5e0!3m2!1str!2str!4v1707519000000!5m2!1str!2str"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Ofis Konumu"
                        className="opacity-80"
                    ></iframe>
                    {/* Overlay to blend map with dark theme */}
                    <div className="absolute inset-0 bg-blue-900/10 pointer-events-none mix-blend-overlay"></div>
                </section>
            </div>

            <Footer />
        </main>
    );
}
