'use client';

import { useState, useEffect } from 'react';
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import { Plus, Trash, Edit, X, Archive, Code, Smartphone, Brain, Shield, Rocket, Globe } from "lucide-react";
import * as LucideIcons from "lucide-react";

interface Service { id: number; title: string; description: string; iconName: string; imageUrl: string; }

const iconOptions = [
    { name: "Code", icon: Code }, { name: "Smartphone", icon: Smartphone }, { name: "Brain", icon: Brain },
    { name: "Shield", icon: Shield }, { name: "Rocket", icon: Rocket }, { name: "Globe", icon: Globe }, { name: "Archive", icon: Archive }
];

export default function AdminServices() {
    const [services, setServices] = useState<Service[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState<Partial<Service>>({});
    const [file, setFile] = useState<File | null>(null);

    useEffect(() => { fetchServices(); }, []);
    const fetchServices = async () => { try { const r = await fetch('http://127.0.0.1:5280/api/services'); setServices(await r.json()); } catch { } };
    const handleDelete = async (id: number) => { if (!confirm('Silmek istediğinize emin misiniz?')) return; await fetch(`http://127.0.0.1:5280/api/services/${id}`, { method: 'DELETE' }); fetchServices(); };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = new FormData();
        data.append('Id', formData.id?.toString() || '0');
        data.append('Title', formData.title || '');
        data.append('Description', formData.description || '');
        data.append('IconName', formData.iconName || '');
        if (formData.imageUrl) data.append('ImageUrl', formData.imageUrl);
        if (file) data.append('file', file);
        try {
            const res = await fetch(formData.id ? `http://127.0.0.1:5280/api/services/${formData.id}` : 'http://127.0.0.1:5280/api/services', { method: formData.id ? 'PUT' : 'POST', body: data });
            if (!res.ok) { alert(`Hata: ${await res.text()}`); return; }
            setIsModalOpen(false); setFormData({}); setFile(null); fetchServices();
        } catch { alert('Hata oluştu.'); }
    };

    const renderIcon = (s: Service) => {
        if (s.imageUrl) return <img src={s.imageUrl} alt={s.title} className="w-full h-full object-cover rounded-lg" />;
        const Icon = (LucideIcons as any)[s.iconName] || Archive;
        return <Icon size={18} className="text-blue-400" />;
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-xl font-bold text-white">Hizmetler</h1>
                    <p className="text-gray-600 text-xs">Hizmetlerinizi yönetin.</p>
                </div>
                <GradientButton onClick={() => { setFormData({}); setFile(null); setIsModalOpen(true); }}><Plus size={16} /> Yeni Hizmet</GradientButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {services.map((s) => (
                    <GlassCard key={s.id} className="relative group p-5">
                        <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => { setFormData(s); setFile(null); setIsModalOpen(true); }} className="bg-blue-500/10 text-blue-400 p-1.5 rounded-lg hover:bg-blue-500/20"><Edit size={14} /></button>
                            <button onClick={() => handleDelete(s.id)} className="bg-red-500/10 text-red-400 p-1.5 rounded-lg hover:bg-red-500/20"><Trash size={14} /></button>
                        </div>
                        <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center mb-3 overflow-hidden">{renderIcon(s)}</div>
                        <h3 className="text-sm font-semibold text-white mb-1.5">{s.title}</h3>
                        <p className="text-gray-500 text-xs line-clamp-2">{s.description}</p>
                    </GlassCard>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="w-full max-w-lg bg-[#161822] rounded-xl border border-[#1E2231] p-6">
                        <div className="flex justify-between items-center mb-5">
                            <h2 className="text-base font-bold text-white">{formData.id ? 'Hizmeti Düzenle' : 'Yeni Hizmet'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-600 hover:text-white"><X size={18} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <input placeholder="Hizmet Başlığı" className="w-full bg-[#0F1117] border border-[#1E2231] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:ring-1 focus:ring-blue-500 focus:border-blue-500" value={formData.title || ''} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                            <textarea placeholder="Açıklama" className="w-full bg-[#0F1117] border border-[#1E2231] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:ring-1 focus:ring-blue-500 focus:border-blue-500" value={formData.description || ''} onChange={e => setFormData({ ...formData, description: e.target.value })} rows={3} required />
                            <div>
                                <label className="block text-xs text-gray-500 mb-1.5">Görsel (opsiyonel)</label>
                                <input type="file" accept="image/*" className="w-full text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-blue-600 file:text-white hover:file:bg-blue-500" onChange={e => { const f = e.target.files?.[0]; if (f) setFile(f); }} />
                                {formData.imageUrl && !file && <p className="text-[10px] text-emerald-400 mt-1">Mevcut görsel korunacak.</p>}
                            </div>
                            <div>
                                <label className="block text-xs text-gray-500 mb-1.5">Veya İkon Seçin</label>
                                <div className="flex gap-1.5 flex-wrap">
                                    {iconOptions.map((o) => (
                                        <button key={o.name} type="button" onClick={() => setFormData({ ...formData, iconName: o.name })}
                                            className={`p-2 rounded-lg border transition-all ${formData.iconName === o.name ? 'border-blue-500 bg-blue-500/10 text-blue-400' : 'border-[#1E2231] text-gray-600 hover:bg-[#1A1D2B]'}`}>
                                            <o.icon size={16} />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <GradientButton type="submit" className="w-full mt-2">Kaydet</GradientButton>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
