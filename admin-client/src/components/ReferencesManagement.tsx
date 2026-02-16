'use client';

import { useState, useEffect, useRef } from 'react';
import { Plus, Trash2, Save, X, ImageIcon } from 'lucide-react';

interface Reference {
    id: number;
    name: string;
    logoUrl: string;
    order: number;
    isActive: boolean;
}

export default function ReferencesManagement() {
    const [references, setReferences] = useState<Reference[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentRef, setCurrentRef] = useState<Partial<Reference>>({});
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetchRefences();
    }, []);

    const fetchRefences = async () => {
        try {
            const res = await fetch('http://localhost:5280/api/references/admin');
            const data = await res.json();
            setReferences(data);
        } catch (error) {
            console.error('Failed to fetch references', error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Bu referansı silmek istediğinize emin misiniz?')) return;
        try {
            await fetch(`http://localhost:5280/api/references/${id}`, { method: 'DELETE' });
            fetchRefences();
        } catch (error) {
            console.error('Failed to delete', error);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();

        const formData = new FormData();
        // ID sadece update işleminde gerekli
        if (currentRef.id) formData.append('Id', currentRef.id.toString());

        // Name alanı zorunlu
        if (!currentRef.name) {
            alert("Lütfen firma adını giriniz.");
            return;
        }
        formData.append('Name', currentRef.name);

        formData.append('Order', (currentRef.order || 0).toString());
        formData.append('IsActive', (currentRef.isActive ?? true).toString());

        // URL varsa ekle
        if (currentRef.logoUrl) formData.append('LogoUrl', currentRef.logoUrl);

        // Dosya varsa ekle
        if (selectedFile) {
            formData.append('file', selectedFile);
        }

        const method = currentRef.id ? 'PUT' : 'POST';
        const url = currentRef.id
            ? `http://localhost:5280/api/references/${currentRef.id}`
            : 'http://localhost:5280/api/references';

        try {
            console.log(`Sending ${method} request to ${url}`);

            const res = await fetch(url, {
                method,
                body: formData,
            });

            if (!res.ok) {
                const errorText = await res.text();
                console.error("Server Error:", errorText);
                throw new Error(`Server responded with ${res.status}: ${errorText}`);
            }

            // Başarılı
            setIsEditing(false);
            setCurrentRef({});
            setSelectedFile(null);
            fetchRefences();
            alert("Referans başarıyla kaydedildi.");
        } catch (error) {
            console.error('Failed to save reference:', error);
            alert(`Kaydedilirken bir hata oluştu: ${error}`);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setCurrentRef({ ...currentRef, logoUrl: URL.createObjectURL(file) });
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center bg-[#0F1115] p-6 rounded-3xl border border-white/5">
                <div>
                    <h2 className="text-2xl font-bold text-white">Referans Listesi</h2>
                    <p className="text-white/40 text-sm">Web sitesinde kayan bantta görünecek logolar.</p>
                </div>
                <button
                    onClick={() => { setCurrentRef({ order: 0, isActive: true }); setSelectedFile(null); setIsEditing(true); }}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all"
                >
                    <Plus size={18} /> Yeni Ekle
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {references.map((ref) => (
                    <div key={ref.id} className="bg-[#0F1115] border border-white/5 p-6 rounded-2xl flex items-center justify-between group hover:border-blue-500/30 transition-all">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center p-2">
                                {ref.logoUrl ? (
                                    <img src={ref.logoUrl} alt={ref.name} className="max-w-full max-h-full object-contain" />
                                ) : (
                                    <ImageIcon className="text-white/20" />
                                )}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-white">{ref.name}</h3>
                                <div className="flex gap-4 text-xs font-mono text-white/40 mt-1">
                                    <span>Sıra: {ref.order}</span>
                                    <span className={ref.isActive ? "text-green-400" : "text-red-400"}>
                                        {ref.isActive ? "Aktif" : "Pasif"}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => { setCurrentRef(ref); setSelectedFile(null); setIsEditing(true); }}
                                className="p-3 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors"
                            >
                                Düzenle
                            </button>
                            <button
                                onClick={() => handleDelete(ref.id)}
                                className="p-3 hover:bg-red-500/10 rounded-lg text-red-400 transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Modal */}
            {isEditing && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <form onSubmit={handleSave} className="bg-[#0A0C10] border border-white/10 p-8 rounded-3xl w-full max-w-lg space-y-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white">{currentRef.id ? 'Referansı Düzenle' : 'Yeni Referans'}</h3>
                            <button type="button" onClick={() => setIsEditing(false)} className="text-white/40 hover:text-white"><X /></button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-white/40 uppercase mb-2">Firma Adı</label>
                                <input
                                    type="text"
                                    required
                                    value={currentRef.name || ''}
                                    onChange={e => setCurrentRef({ ...currentRef, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-white/40 uppercase mb-2">Firma Logosu</label>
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
                                    {currentRef.logoUrl ? (
                                        <div className="relative w-32 h-32 flex items-center justify-center">
                                            <img src={currentRef.logoUrl} alt="Logo Preview" className="max-w-full max-h-full object-contain" />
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
                                        value={currentRef.order || 0}
                                        onChange={e => setCurrentRef({ ...currentRef, order: parseInt(e.target.value) })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <div className="flex-1 flex items-end">
                                    <label className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-4 w-full cursor-pointer hover:bg-white/10">
                                        <input
                                            type="checkbox"
                                            checked={currentRef.isActive ?? true}
                                            onChange={e => setCurrentRef({ ...currentRef, isActive: e.target.checked })}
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
