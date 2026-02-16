'use client';

import { useState, useEffect } from 'react';
import { Plus, Trash2, Save, X, Zap } from 'lucide-react';
import * as Icons from 'lucide-react';

interface Solution {
    id: number;
    title: string;
    description: string;
    iconName: string;
    linkUrl?: string;
    order: number;
    isActive: boolean;
}

export default function SolutionsManagement() {
    const [solutions, setSolutions] = useState<Solution[]>([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentSol, setCurrentSol] = useState<Partial<Solution>>({});

    useEffect(() => {
        fetchSolutions();
    }, []);

    const fetchSolutions = async () => {
        try {
            const res = await fetch('http://localhost:5280/api/solutions/admin');
            const data = await res.json();
            setSolutions(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Silmek istediğinize emin misiniz?')) return;
        try {
            await fetch(`http://localhost:5280/api/solutions/${id}`, { method: 'DELETE' });
            fetchSolutions();
        } catch (error) {
            console.error(error);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const method = currentSol.id ? 'PUT' : 'POST';
        const url = currentSol.id
            ? `http://localhost:5280/api/solutions/${currentSol.id}`
            : 'http://localhost:5280/api/solutions';

        try {
            await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(currentSol),
            });
            setIsEditing(false);
            setCurrentSol({});
            fetchSolutions();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center bg-[#0F1115] p-6 rounded-3xl border border-white/5">
                <div>
                    <h2 className="text-2xl font-bold text-white">Kurumsal Çözümler</h2>
                    <p className="text-white/40 text-sm">Listelenecek çözüm hizmetleri.</p>
                </div>
                <button
                    onClick={() => { setCurrentSol({ order: 0, isActive: true, iconName: 'Zap' }); setIsEditing(true); }}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all"
                >
                    <Plus size={18} /> Yeni Ekle
                </button>
            </div>

            <div className="space-y-4">
                {solutions.map((sol) => (
                    <div key={sol.id} className="bg-[#0F1115] border border-white/5 p-8 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group hover:border-blue-500/30 transition-all">
                        <div className="flex items-start gap-6">
                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-blue-500 mt-1">
                                {/* @ts-ignore */}
                                {/* @ts-ignore */}
                                {Icons[sol.iconName] ? (
                                    (() => {
                                        const IconComponent = Icons[sol.iconName as keyof typeof Icons] as React.ElementType;
                                        return <IconComponent size={24} />;
                                    })()
                                ) : (
                                    <Zap size={24} />
                                )}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">{sol.title}</h3>
                                <p className="text-white/40 max-w-2xl text-sm leading-relaxed">{sol.description}</p>
                            </div>
                        </div>

                        <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => { setCurrentSol(sol); setIsEditing(true); }} className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-white uppercase tracking-wider">Düzenle</button>
                            <button onClick={() => handleDelete(sol.id)} className="p-2 hover:bg-red-500/10 rounded-xl text-red-400"><Trash2 size={18} /></button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Modal */}
            {isEditing && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <form onSubmit={handleSave} className="bg-[#0A0C10] border border-white/10 p-8 rounded-3xl w-full max-w-lg space-y-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white">{currentSol.id ? 'Çözüm Düzenle' : 'Yeni Çözüm'}</h3>
                            <button type="button" onClick={() => setIsEditing(false)} className="text-white/40 hover:text-white"><X /></button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-white/40 uppercase mb-2">Başlık</label>
                                <input
                                    type="text"
                                    required
                                    value={currentSol.title || ''}
                                    onChange={e => setCurrentSol({ ...currentSol, title: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-white/40 uppercase mb-2">Açıklama</label>
                                <textarea
                                    required
                                    rows={3}
                                    value={currentSol.description || ''}
                                    onChange={e => setCurrentSol({ ...currentSol, description: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none resize-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-white/40 uppercase mb-2">İkon Adı (Lucide)</label>
                                    <input
                                        type="text"
                                        placeholder="Zap, Shield etc."
                                        value={currentSol.iconName || ''}
                                        onChange={e => setCurrentSol({ ...currentSol, iconName: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-white/40 uppercase mb-2">Detay Linki</label>
                                    <input
                                        type="text"
                                        value={currentSol.linkUrl || ''}
                                        onChange={e => setCurrentSol({ ...currentSol, linkUrl: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-xs font-bold text-white/40 uppercase mb-2">Sıralama</label>
                                    <input
                                        type="number"
                                        value={currentSol.order || 0}
                                        onChange={e => setCurrentSol({ ...currentSol, order: parseInt(e.target.value) })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <div className="flex-1 flex items-end">
                                    <label className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-4 w-full cursor-pointer hover:bg-white/10">
                                        <input
                                            type="checkbox"
                                            checked={currentSol.isActive ?? true}
                                            onChange={e => setCurrentSol({ ...currentSol, isActive: e.target.checked })}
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
