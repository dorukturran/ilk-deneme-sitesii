'use client';

import { useState, useEffect, useRef } from 'react';
import { Plus, Trash2, Save, X, ImageIcon, Link as LinkIcon } from 'lucide-react';

interface Partner {
    id: number;
    name: string;
    logoUrl: string;
    websiteUrl: string;
    order: number;
    isActive: boolean;
}

export default function PartnersManagement() {
    const [partners, setPartners] = useState<Partner[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentPartner, setCurrentPartner] = useState<Partial<Partner>>({});
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetchPartners();
    }, []);

    const fetchPartners = async () => {
        try {
            const res = await fetch('http://localhost:5280/api/partners/admin');
            const data = await res.json();
            setPartners(data);
        } catch (error) {
            console.error('Failed to fetch partners', error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Bu iş ortağını silmek istediğinize emin misiniz?')) return;
        try {
            await fetch(`http://localhost:5280/api/partners/${id}`, { method: 'DELETE' });
            fetchPartners();
        } catch (error) {
            console.error('Failed to delete', error);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();

        const formData = new FormData();
        if (currentPartner.id) formData.append('Id', currentPartner.id.toString());

        if (!currentPartner.name) {
            alert("Lütfen iş ortağı adını giriniz.");
            return;
        }
        formData.append('Name', currentPartner.name);
        formData.append('WebsiteUrl', currentPartner.websiteUrl || '');
        formData.append('Order', (currentPartner.order || 0).toString());
        formData.append('IsActive', (currentPartner.isActive ?? true).toString());

        if (currentPartner.logoUrl && !selectedFile) formData.append('LogoUrl', currentPartner.logoUrl);
        if (selectedFile) {
            formData.append('file', selectedFile);
        }

        const method = currentPartner.id ? 'PUT' : 'POST';
        const url = currentPartner.id
            ? `http://localhost:5280/api/partners/${currentPartner.id}`
            : 'http://localhost:5280/api/partners';

        try {
            const res = await fetch(url, {
                method,
                body: formData,
            });

            if (!res.ok) {
                const errorText = await res.text();
                throw new Error(errorText);
            }

            setIsEditing(false);
            setCurrentPartner({});
            setSelectedFile(null);
            fetchPartners();
            alert("İş ortağı başarıyla kaydedildi.");
        } catch (error) {
            console.error('Failed to save partner:', error);
            alert(`Hata: ${error}`);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setCurrentPartner({ ...currentPartner, logoUrl: URL.createObjectURL(file) });
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center bg-[#0F1115] p-6 rounded-3xl border border-white/5">
                <div>
                    <h2 className="text-2xl font-bold text-white">İş Ortakları</h2>
                    <p className="text-white/40 text-sm">"Biz Kimiz?" bölümünde görünecek partnerler.</p>
                </div>
                <button
                    onClick={() => { setCurrentPartner({ order: 0, isActive: true }); setSelectedFile(null); setIsEditing(true); }}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all"
                >
                    <Plus size={18} /> Yeni Ekle
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {partners.map((partner) => (
                    <div key={partner.id} className="bg-[#0F1115] border border-white/5 p-6 rounded-2xl flex items-center justify-between group hover:border-blue-500/30 transition-all">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center p-2">
                                {partner.logoUrl ? (
                                    <img src={partner.logoUrl} alt={partner.name} className="max-w-full max-h-full object-contain" />
                                ) : (
                                    <ImageIcon className="text-white/20" />
                                )}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-white">{partner.name}</h3>
                                {partner.websiteUrl && (
                                    <p className="text-xs text-blue-400 truncate max-w-[150px]">{partner.websiteUrl}</p>
                                )}
                                <div className="flex gap-4 text-xs font-mono text-white/40 mt-1">
                                    <span>Sıra: {partner.order}</span>
                                    <span className={partner.isActive ? "text-green-400" : "text-red-400"}>
                                        {partner.isActive ? "Aktif" : "Pasif"}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => { setCurrentPartner(partner); setSelectedFile(null); setIsEditing(true); }}
                                className="p-3 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
                            >
                                Düzenle
                            </button>
                            <button
                                onClick={() => handleDelete(partner.id)}
                                className="p-3 hover:bg-red-500/10 rounded-lg text-red-400 transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {isEditing && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <form onSubmit={handleSave} className="bg-[#0A0C10] border border-white/10 p-8 rounded-3xl w-full max-w-lg space-y-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white">{currentPartner.id ? 'İş Ortağını Düzenle' : 'Yeni İş Ortağı'}</h3>
                            <button type="button" onClick={() => setIsEditing(false)} className="text-white/40 hover:text-white"><X /></button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-white/40 uppercase mb-2">Firma Adı</label>
                                <input
                                    type="text"
                                    required
                                    value={currentPartner.name || ''}
                                    onChange={e => setCurrentPartner({ ...currentPartner, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-white/40 uppercase mb-2">Website URL (Opsiyonel)</label>
                                <div className="relative">
                                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                                    <input
                                        type="url"
                                        placeholder="https://example.com"
                                        value={currentPartner.websiteUrl || ''}
                                        onChange={e => setCurrentPartner({ ...currentPartner, websiteUrl: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 pl-12 text-white focus:border-blue-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-white/40 uppercase mb-2">Logo</label>
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-full bg-white/5 border border-dashed border-white/10 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-white/[0.08] transition-all"
                                >
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileChange}
                                        className="hidden"
                                        accept="image/*"
                                    />
                                    {currentPartner.logoUrl ? (
                                        <div className="relative w-32 h-32 flex items-center justify-center">
                                            <img src={currentPartner.logoUrl} alt="Logo Preview" className="max-w-full max-h-full object-contain" />
                                            <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition-opacity rounded-lg">
                                                <span className="text-xs font-bold text-white">Değiştir</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <ImageIcon className="text-white/20 mb-3" size={32} />
                                            <span className="text-xs font-bold text-white/40">Görsel Seç</span>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-xs font-bold text-white/40 uppercase mb-2">Sıralama</label>
                                    <input
                                        type="number"
                                        value={currentPartner.order || 0}
                                        onChange={e => setCurrentPartner({ ...currentPartner, order: parseInt(e.target.value) })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <div className="flex-1 flex items-end">
                                    <label className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-4 w-full cursor-pointer hover:bg-white/10">
                                        <input
                                            type="checkbox"
                                            checked={currentPartner.isActive ?? true}
                                            onChange={e => setCurrentPartner({ ...currentPartner, isActive: e.target.checked })}
                                            className="w-5 h-5 rounded border-white/20 bg-transparent text-blue-600 focus:ring-0"
                                        />
                                        <span className="text-sm font-bold text-white">Aktif</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-white/10 flex justify-end gap-4">
                            <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-3 rounded-xl text-white/60 hover:text-white font-bold">Iptal</button>
                            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2">
                                <Save size={18} /> Kaydet
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
