'use client';

import { useState, useEffect, useRef } from 'react';
import {
    Plus, Trash, Edit, X, Save, Image as ImageIcon, Link as LinkIcon
} from "lucide-react";
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectsManagement() {
    const [projects, setProjects] = useState<any[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProject, setCurrentProject] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await fetch('http://127.0.0.1:5280/api/projects');
            const data = await res.json();
            setProjects(data);
        } catch (err) {
            console.error("Fetch error:", err);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        if (currentProject.id) formData.append('Id', currentProject.id.toString());
        formData.append('Title', currentProject.title);
        formData.append('Category', currentProject.category);
        formData.append('Description', currentProject.description || '');
        if (currentProject.link) formData.append('Link', currentProject.link);

        // Mevcut görsel URL'ini de gönderelim, eğer dosya seçilmediyse backend bunu kullanabilir veya koruyabilir
        if (currentProject.imageUrl) formData.append('ImageUrl', currentProject.imageUrl);

        if (selectedFile) {
            formData.append('file', selectedFile);
        }

        const method = currentProject.id ? 'PUT' : 'POST';
        const url = currentProject.id
            ? `http://127.0.0.1:5280/api/projects/${currentProject.id}`
            : 'http://127.0.0.1:5280/api/projects';

        try {
            await fetch(url, {
                method,
                body: formData
            });
            await fetchProjects();
            setIsModalOpen(false);
            setCurrentProject(null);
            setSelectedFile(null);
        } catch (err) {
            alert("Kaydedilirken bir hata oluştu.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Bu projeyi silmek istediğinize emin misiniz?")) return;
        try {
            await fetch(`http://127.0.0.1:5280/api/projects/${id}`, { method: 'DELETE' });
            await fetchProjects();
        } catch (err) {
            alert("Silinirken bir hata oluştu.");
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setCurrentProject({ ...currentProject, imageUrl: URL.createObjectURL(file) });
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-black tracking-tighter uppercase italic">Portfolyo Yönetimi</h2>
                    <p className="text-white/20 text-[10px] font-bold mt-1 uppercase tracking-widest">Tamamlanan projeleri listeleyin</p>
                </div>
                <button
                    onClick={() => {
                        setCurrentProject({ title: '', category: '', description: '', imageUrl: '', link: '' });
                        setSelectedFile(null);
                        setIsModalOpen(true);
                    }}
                    className="btn-admin flex items-center gap-2"
                >
                    <Plus size={18} /> Yeni Proje Ekle
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map((p) => (
                    <div key={p.id} className="glass-admin group relative overflow-hidden flex flex-col items-center">
                        <div className="w-full aspect-video rounded-xl bg-white/5 mb-6 overflow-hidden relative">
                            {p.imageUrl ? (
                                <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-white/10 uppercase font-black italic">No Image</div>
                            )}
                        </div>
                        <h4 className="font-bold uppercase tracking-tight text-white/80 text-center mb-1">{p.title}</h4>
                        <p className="text-[9px] text-blue-500 font-bold uppercase tracking-[0.2em] mb-6">{p.category}</p>

                        <div className="flex gap-4 border-t border-white/5 pt-6 w-full justify-center">
                            <button
                                onClick={() => { setCurrentProject(p); setSelectedFile(null); setIsModalOpen(true); }}
                                className="text-white/20 hover:text-white transition-all"
                            >
                                <Edit size={16} />
                            </button>
                            <button
                                onClick={() => handleDelete(p.id)}
                                className="text-white/20 hover:text-red-500 transition-all"
                            >
                                <Trash size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Project Editor Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-xl bg-[#0F1115] border border-white/5 rounded-3xl p-10 shadow-2xl">
                            <h3 className="text-xl font-black uppercase italic tracking-tighter mb-10">
                                {currentProject.id ? 'Projeyi Düzenle' : 'Yeni Proje Ekle'}
                            </h3>

                            <form onSubmit={handleSave} className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">Proje Başlığı</label>
                                        <input required value={currentProject.title} onChange={(e) => setCurrentProject({ ...currentProject, title: e.target.value })} className="input-admin" placeholder="Örn: E-Ticaret Portalı" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">Kategori</label>
                                        <input required value={currentProject.category} onChange={(e) => setCurrentProject({ ...currentProject, category: e.target.value })} className="input-admin" placeholder="Örn: Web Geliştirme" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">Proje Görseli</label>
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        className="relative group cursor-pointer border-2 border-dashed border-white/10 hover:border-blue-500/50 rounded-xl p-8 flex flex-col items-center justify-center transition-all bg-white/[0.02]"
                                    >
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={handleFileChange}
                                            className="hidden"
                                            accept="image/*"
                                        />

                                        {currentProject.imageUrl ? (
                                            <div className="relative w-full h-32 rounded-lg overflow-hidden">
                                                <img src={currentProject.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <span className="text-xs font-bold text-white">Değiştir</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <ImageIcon className="text-white/20 mb-2 group-hover:text-blue-500 transition-colors" size={24} />
                                                <span className="text-xs text-white/40 font-bold uppercase">Görsel Seç</span>
                                            </>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-white/20 uppercase tracking-widest ml-1">Proje Tanımı / Hikayesi</label>
                                    <textarea rows={3} value={currentProject.description || ''} onChange={(e) => setCurrentProject({ ...currentProject, description: e.target.value })} className="input-admin resize-none" placeholder="Projenin amacını ve detaylarını yazın..." />
                                </div>

                                <button disabled={loading} className="btn-admin w-full flex items-center justify-center gap-3">
                                    {loading ? 'Kaydediliyor...' : <><Save size={18} /> PROJEYİ KAYDET</>}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
