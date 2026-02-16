'use client';

import { useState, useEffect, useRef } from 'react';
import {
    Plus, Trash, Edit, X, Save,
    Code, Smartphone, Zap, Shield, Layers, Globe, Mail, Image as ImageIcon
} from "lucide-react";
import { motion, AnimatePresence } from 'framer-motion';
import AutomationAnimation from './AutomationAnimation';

// Icon options matching backend expectation if needed, or just for UI selection
const iconOptions = ['Code', 'Smartphone', 'Zap', 'Shield', 'Layers', 'Globe', 'Mail'];

export default function ServicesManagement() {
    const [services, setServices] = useState<any[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Updated state to match Service.cs model: Title, Description, IconName, ImageUrl, TechStack
    const [currentService, setCurrentService] = useState<any>({
        title: '',
        description: '',
        iconName: 'Zap',
        techStack: '',
        imageUrl: '',
        file: null // for upload
    });

    const [loading, setLoading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const res = await fetch('http://localhost:5280/api/services');
            const data = await res.json();
            setServices(data);
        } catch (err) {
            console.error("Fetch error:", err);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setCurrentService({ ...currentService, file: file });
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const method = currentService.id ? 'PUT' : 'POST';
        const url = currentService.id
            ? `http://localhost:5280/api/services/${currentService.id}`
            : 'http://localhost:5280/api/services';

        // Use FormData for file upload
        const formData = new FormData();
        formData.append('Title', currentService.title);
        formData.append('Description', currentService.description);
        formData.append('IconName', currentService.iconName);
        formData.append('TechStack', currentService.techStack || '');

        if (currentService.id) {
            formData.append('Id', currentService.id.toString());
            // Preserve existing ImageUrl if no new file
            if (!currentService.file && currentService.imageUrl) {
                formData.append('ImageUrl', currentService.imageUrl);
            }
        }

        if (currentService.file) {
            formData.append('file', currentService.file);
        }

        try {
            const res = await fetch(url, {
                method,
                body: formData, // No Content-Type header needed, browser sets it for FormData
            });

            if (!res.ok) throw new Error('Failed to save');

            await fetchServices();
            setIsModalOpen(false);
            resetForm();
        } catch (err) {
            console.error(err);
            alert("Kaydedilirken bir hata oluştu.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Bu hizmeti silmek istediğinize emin misiniz?")) return;
        try {
            await fetch(`http://localhost:5280/api/services/${id}`, { method: 'DELETE' });
            await fetchServices();
        } catch (err) {
            alert("Silinirken bir hata oluştu.");
        }
    };

    const resetForm = () => {
        setCurrentService({
            title: '',
            description: '',
            iconName: 'Zap',
            techStack: '',
            imageUrl: '',
            file: null
        });
        setPreviewUrl(null);
    };

    const openForEdit = (service: any) => {
        setCurrentService({
            id: service.id,
            title: service.title,
            description: service.description,
            iconName: service.iconName,
            techStack: service.techStack,
            imageUrl: service.imageUrl,
            file: null
        });
        setPreviewUrl(service.imageUrl || null);
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-black tracking-tighter uppercase italic">Hizmet Yönetimi</h2>
                    <p className="text-white/20 text-[10px] font-bold mt-1 uppercase tracking-widest">Sitenizdeki hizmetleri yönetin</p>
                </div>
                <button
                    onClick={() => {
                        resetForm();
                        setIsModalOpen(true);
                    }}
                    className="btn-admin flex items-center gap-2"
                >
                    <Plus size={18} /> Yeni Hizmet Ekle
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((s) => (
                    <div key={s.id} className="glass-admin flex flex-col justify-between group h-full relative overflow-hidden">

                        {/* Image / Icon Area */}
                        <div className="h-40 w-full bg-white/5 rounded-t-xl mb-4 relative overflow-hidden flex items-center justify-center">
                            {s.imageUrl ? (
                                <img src={s.imageUrl} alt={s.title} className="w-full h-full object-cover" />
                            ) : (
                                <div className="text-white/20">
                                    {/* Render icon dynamically if possible, or fallback */}
                                    {/* Simple dynamic icon render */}
                                    <Zap size={48} />
                                </div>
                            )}
                            <div className="absolute top-2 right-2 bg-black/50 p-2 rounded-lg backdrop-blur-md">
                                {/* Icon badge */}
                                <span className="text-[10px] font-mono text-white/60">{s.iconName}</span>
                            </div>
                        </div>

                        <div className="px-4 pb-4 flex-grow">
                            <h4 className="font-bold uppercase tracking-tight text-white/80 mb-2">{s.title}</h4>
                            <p className="text-[11px] text-white/30 leading-relaxed mb-4 line-clamp-3">{s.description}</p>

                            {s.techStack && (
                                <div className="flex flex-wrap gap-1 mb-4">
                                    {s.techStack.split(',').map((t: string, i: number) => (
                                        <span key={i} className="text-[9px] bg-white/5 px-2 py-1 rounded text-white/40">{t.trim()}</span>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex gap-2 p-4 border-t border-white/5 bg-white/[0.02]">
                            <button
                                onClick={() => openForEdit(s)}
                                className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
                            >
                                <Edit size={14} /> DÜZENLE
                            </button>
                            <button
                                onClick={() => handleDelete(s.id)}
                                className="p-2 hover:bg-red-500/10 rounded-lg text-white/20 hover:text-red-500 transition-all"
                            >
                                <Trash size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Editor Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-2xl bg-[#0F1115] border border-white/5 rounded-3xl p-8 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
                            <div className="flex justify-between items-center mb-6 shrink-0">
                                <h3 className="text-xl font-black uppercase italic tracking-tighter">
                                    {currentService.id ? 'Hizmeti Düzenle' : 'Yeni Hizmet Oluştur'}
                                </h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-white/20 hover:text-white"><X size={20} /></button>
                            </div>

                            <div className="overflow-y-auto pr-2 custom-scrollbar">
                                <form onSubmit={handleSave} className="space-y-6">

                                    {/* Image Upload */}
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">Hizmet Görseli</label>
                                        <div
                                            onClick={() => fileInputRef.current?.click()}
                                            className="w-full h-40 bg-white/5 border border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-500/50 hover:bg-white/[0.07] transition-all relative overflow-hidden group"
                                        >
                                            {previewUrl ? (
                                                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                                            ) : (
                                                <div className="flex flex-col items-center gap-2 text-white/20 group-hover:text-white/60 transition-colors">
                                                    <ImageIcon size={32} />
                                                    <span className="text-xs font-bold uppercase">Görsel Seç</span>
                                                </div>
                                            )}

                                            {previewUrl && (
                                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <span className="bg-black/80 text-white text-xs px-4 py-2 rounded-full font-bold">Resmi Değiştir</span>
                                                </div>
                                            )}

                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={handleFileChange}
                                                className="hidden"
                                                accept="image/*"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">Hizmet Adı</label>
                                            <input
                                                required
                                                value={currentService.title}
                                                onChange={(e) => setCurrentService({ ...currentService, title: e.target.value })}
                                                className="input-admin" placeholder="Örn: SEO Optimizasyonu"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">İkon</label>
                                            <select
                                                value={currentService.iconName}
                                                onChange={(e) => setCurrentService({ ...currentService, iconName: e.target.value })}
                                                className="input-admin appearance-none"
                                            >
                                                {iconOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">Açıklama</label>
                                        <textarea
                                            required rows={4}
                                            value={currentService.description}
                                            onChange={(e) => setCurrentService({ ...currentService, description: e.target.value })}
                                            className="input-admin resize-none" placeholder="Hizmet detaylarını buraya girin..."
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">Teknolojiler (Opsiyonel)</label>
                                        <input
                                            value={currentService.techStack || ''}
                                            onChange={(e) => setCurrentService({ ...currentService, techStack: e.target.value })}
                                            className="input-admin" placeholder="Örn: React, Next.js, C# (Virgülle ayırın)"
                                        />
                                    </div>

                                    <button disabled={loading} className="btn-admin w-full flex items-center justify-center gap-3">
                                        {loading ? 'Yükleniyor...' : <><Save size={18} /> KAYDET</>}
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
