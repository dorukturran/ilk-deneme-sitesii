'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlassCard from "@/components/ui/GlassCard";
import { motion } from 'framer-motion';
import * as LucideIcons from "lucide-react";
import { Archive, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface Service { id: number; title: string; description: string; iconName: string; imageUrl?: string; }

export default function Services() {
    const [services, setServices] = useState<Service[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('http://127.0.0.1:5280/api/services')
            .then(r => r.json()).then(d => { setServices(d); setIsLoading(false); })
            .catch(() => setIsLoading(false));
    }, []);

    const renderIcon = (name: string) => {
        const Icon = (LucideIcons as any)[name] || Archive;
        return <Icon size={20} className="text-blue-400" />;
    };

    return (
        <main className="min-h-screen bg-[#0F1117]">
            <Navbar />
            <div className="pt-28 pb-12 px-6 max-w-7xl mx-auto">
                <span className="text-blue-400 font-medium text-xs tracking-widest uppercase mb-2 block">Neler Yapıyoruz?</span>
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">Dijital <span className="text-blue-400">Çözümlerimiz</span></h1>
                <p className="text-gray-500 text-sm max-w-lg">Sınırları zorlayan teknolojilerle işinizi geleceğe hazırlıyoruz.</p>
            </div>

            <div className="pb-20 px-6 max-w-7xl mx-auto">
                {isLoading ? (
                    <div className="text-center py-16"><div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto"></div></div>
                ) : services.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {services.map((s, i) => (
                            <Link key={s.id} href={`/services/${s.id}`}>
                                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group h-full">
                                    <GlassCard className="h-full p-6 flex flex-col">
                                        <div className="mb-4">
                                            {s.imageUrl ? (
                                                <div className="relative w-10 h-10 rounded-lg overflow-hidden"><Image src={s.imageUrl} alt={s.title} fill unoptimized className="object-cover" /></div>
                                            ) : (
                                                <div className="w-9 h-9 bg-blue-500/10 rounded-lg flex items-center justify-center">{renderIcon(s.iconName)}</div>
                                            )}
                                        </div>
                                        <h3 className="text-sm font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">{s.title}</h3>
                                        <p className="text-gray-500 text-xs leading-relaxed mb-4 flex-grow">{s.description}</p>
                                        <span className="text-xs font-medium text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1">Detay <ArrowRight size={12} /></span>
                                    </GlassCard>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-600 py-20 bg-[#161822] rounded-xl border border-[#1E2231]">
                        <Archive size={40} className="mx-auto mb-3 opacity-30" />
                        <p className="text-sm">Henüz hizmet eklenmemiş.</p>
                    </div>
                )}
            </div>
            <Footer />
        </main>
    );
}
