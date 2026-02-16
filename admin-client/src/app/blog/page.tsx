'use client';

import { useState, useEffect } from 'react';
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import { Plus, Trash, Edit, X } from "lucide-react";

interface BlogPost { id: number; title: string; content: string; author: string; tags: string; slug: string; imageUrl: string; }

export default function AdminBlog() {
    const [blogs, setBlogs] = useState<BlogPost[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState<Partial<BlogPost>>({});
    const [file, setFile] = useState<File | null>(null);

    useEffect(() => { fetchBlogs(); }, []);
    const fetchBlogs = async () => { try { const r = await fetch('http://127.0.0.1:5280/api/blog'); setBlogs(await r.json()); } catch { } };
    const handleDelete = async (id: number) => { if (!confirm('Silmek istediğinize emin misiniz?')) return; await fetch(`http://127.0.0.1:5280/api/blog/${id}`, { method: 'DELETE' }); fetchBlogs(); };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = new FormData();
        data.append('Id', formData.id?.toString() || '0');
        data.append('Title', formData.title || '');
        data.append('Content', formData.content || '');
        data.append('Author', formData.author || 'Admin');
        data.append('Tags', formData.tags || '');
        let slug = formData.slug;
        if (!slug && formData.title) slug = formData.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
        data.append('Slug', slug || '');
        if (formData.imageUrl) data.append('ImageUrl', formData.imageUrl);
        if (file) data.append('file', file);
        try {
            const res = await fetch(formData.id ? `http://127.0.0.1:5280/api/blog/${formData.id}` : 'http://127.0.0.1:5280/api/blog', { method: formData.id ? 'PUT' : 'POST', body: data });
            if (!res.ok) { alert(`Hata: ${await res.text()}`); return; }
            setIsModalOpen(false); setFormData({}); setFile(null); fetchBlogs();
        } catch { alert('Bir hata oluştu.'); }
    };

    const inputCls = "w-full bg-[#0F1117] border border-[#1E2231] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:ring-1 focus:ring-blue-500 focus:border-blue-500";

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div><h1 className="text-xl font-bold text-white">Blog Yazıları</h1><p className="text-gray-600 text-xs">Blog yazılarınızı yönetin.</p></div>
                <GradientButton onClick={() => { setFormData({}); setFile(null); setIsModalOpen(true); }}><Plus size={16} /> Yeni Yazı</GradientButton>
            </div>

            <div className="space-y-2">
                {blogs.map((b) => (
                    <GlassCard key={b.id} className="flex justify-between items-center py-3 px-4">
                        <div className="flex items-center gap-3">
                            {b.imageUrl && <img src={b.imageUrl} alt={b.title} className="w-10 h-10 object-cover rounded-lg" />}
                            <div>
                                <h3 className="text-sm font-semibold text-white">{b.title}</h3>
                                <p className="text-[10px] text-gray-600">Yazar: {b.author} · /{b.slug}</p>
                            </div>
                        </div>
                        <div className="flex gap-1.5">
                            <button onClick={() => { setFormData(b); setFile(null); setIsModalOpen(true); }} className="bg-blue-500/10 text-blue-400 p-1.5 rounded-lg hover:bg-blue-500/20"><Edit size={14} /></button>
                            <button onClick={() => handleDelete(b.id)} className="bg-red-500/10 text-red-400 p-1.5 rounded-lg hover:bg-red-500/20"><Trash size={14} /></button>
                        </div>
                    </GlassCard>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="w-full max-w-2xl bg-[#161822] rounded-xl border border-[#1E2231] p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-5">
                            <h2 className="text-base font-bold text-white">{formData.id ? 'Yazıyı Düzenle' : 'Yeni Blog Yazısı'}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-600 hover:text-white"><X size={18} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <div className="grid grid-cols-2 gap-3">
                                <input placeholder="Başlık" className={inputCls} value={formData.title || ''} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                                <input placeholder="Yazar" className={inputCls} value={formData.author || 'Admin'} onChange={e => setFormData({ ...formData, author: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-xs text-gray-500 mb-1.5">Kapak Görseli</label>
                                <input type="file" accept="image/*" className="w-full text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-blue-600 file:text-white hover:file:bg-blue-500" onChange={e => { const f = e.target.files?.[0]; if (f) setFile(f); }} />
                                {formData.imageUrl && !file && <p className="text-[10px] text-emerald-400 mt-1">Mevcut görsel korunacak.</p>}
                            </div>
                            <textarea placeholder="İçerik" className={`${inputCls} min-h-[180px]`} value={formData.content || ''} onChange={e => setFormData({ ...formData, content: e.target.value })} required />
                            <input placeholder="Etiketler" className={inputCls} value={formData.tags || ''} onChange={e => setFormData({ ...formData, tags: e.target.value })} />
                            <GradientButton type="submit" className="w-full mt-2">Yayınla</GradientButton>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
