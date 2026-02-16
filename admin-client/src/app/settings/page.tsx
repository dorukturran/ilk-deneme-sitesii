'use client';

import { useState, useEffect } from 'react';
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import { Save, RefreshCcw } from "lucide-react";

interface HeroContent {
    title: string; description: string; phone: string; yearsText: string; address: string; email: string; heroBadge: string;
    featuresTitle: string; featuresDescription: string; projectsTitle: string; projectsDescription: string; blogTitle: string; blogDescription: string;
}

export default function AdminSettings() {
    const [content, setContent] = useState<HeroContent>({
        title: '', description: '', phone: '', yearsText: '', address: '', email: '', heroBadge: '',
        featuresTitle: '', featuresDescription: '', projectsTitle: '', projectsDescription: '', blogTitle: '', blogDescription: ''
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => { fetchContent(); }, []);
    const fetchContent = async () => {
        setIsLoading(true);
        try { const r = await fetch('http://127.0.0.1:5280/api/content'); setContent(await r.json()); } catch { } finally { setIsLoading(false); }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); setIsSaving(true);
        try {
            const res = await fetch('http://127.0.0.1:5280/api/content', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(content) });
            alert(res.ok ? 'Ayarlar kaydedildi!' : 'Hata oluştu.');
        } catch { alert('Bağlantı hatası.'); } finally { setIsSaving(false); }
    };

    if (isLoading) return <div className="flex items-center justify-center min-h-[300px]"><RefreshCcw className="animate-spin text-blue-500" size={24} /></div>;

    const inputCls = "w-full bg-[#0F1117] border border-[#1E2231] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:ring-1 focus:ring-blue-500 focus:border-blue-500";

    return (
        <div className="max-w-4xl">
            <div className="mb-6">
                <h1 className="text-xl font-bold text-white">Genel Ayarlar</h1>
                <p className="text-gray-600 text-xs">Site içeriklerini ve iletişim bilgilerini yönetin.</p>
            </div>

            <GlassCard hoverEffect={false}>
                <form onSubmit={handleSubmit} className="space-y-6 p-1">
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-blue-400 flex items-center gap-2">Hero & Başlıklar</h3>
                        <div className="space-y-1"><label className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Hero Badge</label><input className={inputCls} value={content.heroBadge} onChange={e => setContent({ ...content, heroBadge: e.target.value })} /></div>
                        <div className="space-y-1"><label className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Site Başlığı</label><input className={inputCls} value={content.title} onChange={e => setContent({ ...content, title: e.target.value })} /></div>
                        <div className="space-y-1"><label className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Açıklama</label><textarea className={`${inputCls} h-20`} value={content.description} onChange={e => setContent({ ...content, description: e.target.value })} /></div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-[#1E2231]">
                        <h3 className="text-sm font-semibold text-blue-400">Hizmetler Bölümü</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <input placeholder="Başlık" className={inputCls} value={content.featuresTitle} onChange={e => setContent({ ...content, featuresTitle: e.target.value })} />
                            <input placeholder="Açıklama" className={inputCls} value={content.featuresDescription} onChange={e => setContent({ ...content, featuresDescription: e.target.value })} />
                        </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-[#1E2231]">
                        <h3 className="text-sm font-semibold text-blue-400">Projeler & Blog</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <input placeholder="Proje Başlığı" className={inputCls} value={content.projectsTitle} onChange={e => setContent({ ...content, projectsTitle: e.target.value })} />
                            <input placeholder="Proje Alt Başlığı" className={inputCls} value={content.projectsDescription} onChange={e => setContent({ ...content, projectsDescription: e.target.value })} />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <input placeholder="Blog Başlığı" className={inputCls} value={content.blogTitle} onChange={e => setContent({ ...content, blogTitle: e.target.value })} />
                            <input placeholder="Blog Açıklaması" className={inputCls} value={content.blogDescription} onChange={e => setContent({ ...content, blogDescription: e.target.value })} />
                        </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-[#1E2231]">
                        <h3 className="text-sm font-semibold text-blue-400">İletişim & Footer</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1"><label className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Telefon</label><input className={inputCls} value={content.phone} onChange={e => setContent({ ...content, phone: e.target.value })} /></div>
                            <div className="space-y-1"><label className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Email</label><input className={inputCls} value={content.email} onChange={e => setContent({ ...content, email: e.target.value })} /></div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1"><label className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Adres</label><input className={inputCls} value={content.address} onChange={e => setContent({ ...content, address: e.target.value })} /></div>
                            <div className="space-y-1"><label className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Yıl/Slogan</label><input className={inputCls} value={content.yearsText} onChange={e => setContent({ ...content, yearsText: e.target.value })} /></div>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-[#1E2231]">
                        <GradientButton type="submit" disabled={isSaving}><Save size={14} /> {isSaving ? 'Kaydediliyor...' : 'Ayarları Kaydet'}</GradientButton>
                    </div>
                </form>
            </GlassCard>
        </div>
    );
}
