'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlassCard from "@/components/ui/GlassCard";
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight, Search } from 'lucide-react';
import Link from 'next/link';

interface Project { id: number; title: string; description: string; imageUrl: string; tags: string; link?: string; }

export default function Projects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('http://127.0.0.1:5280/api/projects')
            .then(r => r.json()).then(d => { setProjects(d); setIsLoading(false); })
            .catch(() => setIsLoading(false));
    }, []);

    return (
        <main className="min-h-screen bg-[#0F1117]">
            <Navbar />
            <div className="pt-28 pb-12 px-6 max-w-7xl mx-auto">
                <span className="text-blue-400 font-medium text-xs tracking-widest uppercase mb-2 block">Portföy</span>
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">Seçkin <span className="text-blue-400">Projelerimiz</span></h1>
                <p className="text-gray-500 text-sm max-w-lg">Teknolojiyi sanatla birleştirerek iş ortaklarımıza değer katan dijital deneyimler tasarlıyoruz.</p>
            </div>

            <div className="pb-20 px-6 max-w-7xl mx-auto">
                {isLoading ? (
                    <div className="text-center py-16"><div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto"></div></div>
                ) : projects.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {projects.map((p, i) => (
                            <Link key={p.id} href={`/projects/${p.id}`}>
                                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group h-full">
                                    <GlassCard className="p-0 overflow-hidden h-full flex flex-col">
                                        <div className="relative aspect-[16/10] overflow-hidden">
                                            {p.imageUrl ? <Image src={p.imageUrl} alt={p.title} fill unoptimized className="object-cover transition-transform duration-300 group-hover:scale-105" /> : <div className="w-full h-full bg-[#1A1D2B]"></div>}
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#161822] to-transparent"></div>
                                        </div>
                                        <div className="p-5 flex flex-col flex-grow">
                                            <div className="flex flex-wrap gap-1.5 mb-3">
                                                {p.tags?.split(',').map((t, idx) => (
                                                    <span key={idx} className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-medium rounded">{t.trim()}</span>
                                                ))}
                                            </div>
                                            <h3 className="text-sm font-semibold text-white mb-1.5 group-hover:text-blue-400 transition-colors">{p.title}</h3>
                                            <p className="text-gray-600 text-xs leading-relaxed flex-grow">{p.description || "Dijital çözüm."}</p>
                                            <span className="text-xs font-medium text-blue-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1">İncele <ArrowUpRight size={12} /></span>
                                        </div>
                                    </GlassCard>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-600 py-20 bg-[#161822] rounded-xl border border-[#1E2231]">
                        <Search size={40} className="mx-auto mb-3 opacity-30" />
                        <p className="text-sm font-medium text-gray-400">Henüz proje bulunmuyor</p>
                    </div>
                )}
            </div>
            <Footer />
        </main>
    );
}
