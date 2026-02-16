'use client';

import { useState, useEffect } from 'react';
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import { Plus, Trash, Edit, X } from "lucide-react";

interface Project { id: number; title: string; description: string; imageUrl: string; tags: string; link: string; }

export default function AdminProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState<Partial<Project>>({});
    const [file, setFile] = useState<File | null>(null);

    useEffect(() => { fetchProjects(); }, []);
    const fetchProjects = async () => { try { const r = await fetch('http://127.0.0.1:5280/api/projects'); setProjects(await r.json()); } catch { } };
    const handleDelete = async (id: number) => { if (!confirm('Silmek istediğinize emin misiniz?')) return; await fetch(`http://127.0.0.1:5280/api/projects/${id}`, { method: 'DELETE' }); fetchProjects(); };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = new FormData();
        data.append('Id', formData.id?.toString() || '0');
        data.append('Title', formData.title || '');
        data.append('Description', formData.description || '');
        data.append('Tags', formData.tags || '');
        data.append('Link', formData.link || '');
        if (formData.imageUrl) data.append('ImageUrl', formData.imageUrl);
        if (file) data.append('file', file);
        try {
            const res = await fetch(formData.id ? `http://127.0.0.1:5280/api/projects/${formData.id}` : 'http://127.0.0.1:5280/api/projects', { method: formData.id ? 'PUT' : 'POST', body: data });
            if (!res.ok) { alert(`Hata: ${await res.text()}`); return; }
            setIsModalOpen(false); setFormData({}); setFile(null); fetchProjects();
        } catch { alert('Bir hata oluştu.'); }
    };

    const inputCls = "w-full bg-[#0F1117] border border-[#1E2231] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:ring-1 focus:ring-blue-500 focus:border-blue-500";

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div><h1 className="text-xl font-bold text-white">Projeler</h1><p className="text-gray-600 text-xs">Projelerinizi yönetin.</p></div>
                <GradientButton onClick={() => { setFormData({}); setFile(null); setIsModalOpen(true); }}><Plus size={16} /> Yeni Proje</GradientButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.map((p) => (
                    <GlassCard key={p.id} className="relative group p-0 overflow-hidden">
                        <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                            <button onClick={() => { setFormData(p); setFile(null); setIsModalOpen(true); }} className="bg-blue-500/10 text-blue-400 p-1.5 rounded-lg hover:bg-blue-500/20 backdrop-blur-sm"><Edit size={14} /></button>
                            <button onClick={() => handleDelete(p.id)} className="bg-red-500/10 text-red-400 p-1.5 rounded-lg hover:bg-red-500/20 backdrop-blur-sm"><Trash size={14} /></button>
                        </div>
                        <div className="aspect-video bg-[#1A1D2B] overflow-hidden">
                            {p.imageUrl ? <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-700 text-xs">Görsel Yok</div>}
                        </div>
                        <div className="p-4">
                            <h3 className="text-sm font-semibold text-white mb-1">{p.title}</h3>
                            <p className="text-gray-500 text-xs line-clamp-2">{p.description}</p>
                        </div>
                    </GlassCard>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="w-full max-w-lg bg-[#161822] rounded-xl border border-[#1E2231] p-6">
                        <div className="flex justify-between items-center mb-5">
                            <h2 className="text-base font-bold text-white">{formData.id ? 'Projeyi Düzenle' : 'Yeni Proje'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-600 hover:text-white"><X size={18} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <input placeholder="Proje Başlığı" className={inputCls} value={formData.title || ''} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                            <textarea placeholder="Açıklama" className={inputCls} value={formData.description || ''} onChange={e => setFormData({ ...formData, description: e.target.value })} rows={3} />
                            <div>
                                <label className="block text-xs text-gray-500 mb-1.5">Proje Görseli</label>
                                <input type="file" accept="image/*" className="w-full text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-blue-600 file:text-white hover:file:bg-blue-500" onChange={e => { const f = e.target.files?.[0]; if (f) setFile(f); }} />
                                {formData.imageUrl && !file && <p className="text-[10px] text-emerald-400 mt-1">Mevcut görsel korunacak.</p>}
                            </div>
                            <input placeholder="Proje Linki (opsiyonel)" className={inputCls} value={formData.link || ''} onChange={e => setFormData({ ...formData, link: e.target.value })} />
                            <input placeholder="Etiketler (Virgülle ayırın)" className={inputCls} value={formData.tags || ''} onChange={e => setFormData({ ...formData, tags: e.target.value })} />
                            <GradientButton type="submit" className="w-full mt-2">Kaydet</GradientButton>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
