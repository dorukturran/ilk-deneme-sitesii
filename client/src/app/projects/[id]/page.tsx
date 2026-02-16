'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlassCard from "@/components/ui/GlassCard";
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Project { id: number; title: string; description: string; imageUrl: string; tags: string; link?: string; }

export default function ProjectDetail() {
    const { id } = useParams();
    const [project, setProject] = useState<Project | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch(`http://127.0.0.1:5280/api/projects/${id}`)
            .then(r => r.json()).then(d => { setProject(d); setIsLoading(false); })
            .catch(() => setIsLoading(false));
    }, [id]);

    if (isLoading) return <div className="min-h-screen bg-[#0F1117] flex items-center justify-center text-gray-600">Yükleniyor...</div>;
    if (!project) return <div className="min-h-screen bg-[#0F1117] flex items-center justify-center text-gray-600">Proje bulunamadı.</div>;

    return (
        <main className="min-h-screen bg-[#0F1117]">
            <Navbar />
            <div className="pt-28 pb-20 px-6 max-w-5xl mx-auto">
                <Link href="/projects" className="inline-flex items-center gap-2 text-gray-600 hover:text-white transition-colors mb-8 text-xs font-medium group">
                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Projelere Dön
                </Link>

                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                    <div className="space-y-3">
                        <div className="flex flex-wrap gap-1.5">
                            {project.tags.split(',').map((t, i) => (
                                <span key={i} className="px-2.5 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-medium rounded">{t.trim()}</span>
                            ))}
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{project.title}</h1>
                    </div>

                    <div className="relative aspect-video rounded-xl overflow-hidden border border-[#1E2231]">
                        <Image src={project.imageUrl} alt={project.title} fill unoptimized className="object-cover" />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-4">
                            <h2 className="text-base font-semibold text-white">Proje Hakkında</h2>
                            <div className="text-gray-500 text-sm leading-relaxed whitespace-pre-wrap">{project.description}</div>
                        </div>
                        <GlassCard className="p-5 space-y-4 h-fit">
                            <h3 className="text-sm font-semibold text-white border-b border-[#1E2231] pb-3">Detaylar</h3>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-600">Kategori</span>
                                <span className="text-white font-medium">{project.tags.split(',')[0]}</span>
                            </div>
                            {project.link && (
                                <a href={project.link} target="_blank" rel="noopener noreferrer"
                                    className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-500 transition-colors text-xs">
                                    Canlı Önizleme <ExternalLink size={14} />
                                </a>
                            )}
                        </GlassCard>
                    </div>
                </motion.div>
            </div>
            <Footer />
        </main>
    );
}
