'use client';

import { useState, useEffect } from 'react';
import { Save, RefreshCw, Video } from 'lucide-react';

export default function ContentManagement() {
    const [content, setContent] = useState<any>({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchContent();
    }, []);

    const fetchContent = async () => {
        try {
            const res = await fetch('http://localhost:5280/api/content');
            const data = await res.json();
            setContent(data);
        } catch (error) {
            console.error('Failed to fetch content', error);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await fetch('http://localhost:5280/api/content', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(content),
            });
            alert('İçerik güncellendi!');
        } catch (error) {
            console.error('Failed to save content', error);
            alert('Hata oluştu!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center bg-[#0F1115] p-6 rounded-3xl border border-white/5">
                <div>
                    <h2 className="text-2xl font-bold text-white">Genel İçerik Yönetimi</h2>
                    <p className="text-white/40 text-sm">Hero alanı, iletişim bilgileri ve metinler.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all disabled:opacity-50"
                >
                    {loading ? <RefreshCw className="animate-spin" size={18} /> : <Save size={18} />}
                    Değişiklikleri Kaydet
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Hero Settings */}
                <div className="bg-[#0F1115] border border-white/5 p-8 rounded-3xl space-y-6">
                    <h3 className="text-xl font-bold text-white border-b border-white/5 pb-4 mb-4 flex items-center gap-3">
                        <Video className="text-blue-500" /> Hero Alanı
                    </h3>

                    <div>
                        <label className="block text-xs font-bold text-white/40 uppercase mb-2">Başlık (Title)</label>
                        <textarea
                            rows={3}
                            value={content.Title || ''}
                            onChange={(e) => setContent({ ...content, Title: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none resize-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-white/40 uppercase mb-2">Alt Açıklama (Description)</label>
                        <textarea
                            rows={3}
                            value={content.Description || ''}
                            onChange={(e) => setContent({ ...content, Description: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none resize-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-white/40 uppercase mb-2">Arka Plan Video URL</label>
                        <input
                            type="text"
                            placeholder="https://example.com/video.mp4"
                            value={content.VideoUrl || ''}
                            onChange={(e) => setContent({ ...content, VideoUrl: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none"
                        />
                        <p className="text-[10px] text-white/30 mt-2">MP4 formatında direkt link giriniz. Boş bırakılırsa varsayılan animasyon çalışır.</p>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="bg-[#0F1115] border border-white/5 p-8 rounded-3xl space-y-6">
                    <h3 className="text-xl font-bold text-white border-b border-white/5 pb-4 mb-4">İletişim Bilgileri</h3>

                    <div>
                        <label className="block text-xs font-bold text-white/40 uppercase mb-2">Telefon</label>
                        <input
                            type="text"
                            value={content.Phone || ''}
                            onChange={(e) => setContent({ ...content, Phone: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-white/40 uppercase mb-2">E-posta</label>
                        <input
                            type="text"
                            value={content.Email || ''}
                            onChange={(e) => setContent({ ...content, Email: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-white/40 uppercase mb-2">Adres</label>
                        <textarea
                            rows={2}
                            value={content.Address || ''}
                            onChange={(e) => setContent({ ...content, Address: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none resize-none"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
