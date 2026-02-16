'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlassCard from "@/components/ui/GlassCard";
import { motion } from 'framer-motion';
import { Calendar, User, Tag, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface BlogPost { id: number; title: string; content: string; author: string; tags: string; slug: string; publishedDate: string; imageUrl?: string; }

export default function Blog() {
    const [blogs, setBlogs] = useState<BlogPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('http://127.0.0.1:5280/api/blog')
            .then(r => r.json()).then(d => { setBlogs(d); setIsLoading(false); })
            .catch(() => setIsLoading(false));
    }, []);

    const truncate = (s: string, l: number) => s.length > l ? s.substring(0, l) + "..." : s;

    return (
        <main className="min-h-screen bg-[#0F1117]">
            <Navbar />
            <div className="pt-28 pb-12 px-6 max-w-7xl mx-auto">
                <span className="text-blue-400 font-medium text-xs tracking-widest uppercase mb-2 block">Haberler & Analizler</span>
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">Blog <span className="text-blue-400">Dünyamız</span></h1>
                <p className="text-gray-500 text-sm max-w-lg">Teknoloji dünyasındaki gelişmeleri ve DOESTA ekibinden en son haberleri takip edin.</p>
            </div>

            <div className="pb-20 px-6 max-w-7xl mx-auto">
                {isLoading ? (
                    <div className="text-center py-16"><div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto"></div></div>
                ) : blogs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {blogs.map((b, i) => (
                            <Link key={b.id} href={`/blog/${b.slug || b.id}`}>
                                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group h-full">
                                    <GlassCard className="h-full flex flex-col p-0 overflow-hidden">
                                        <div className="aspect-video relative bg-[#1A1D2B] overflow-hidden">
                                            {b.imageUrl ? <Image src={b.imageUrl} alt={b.title} fill unoptimized className="object-cover transition-transform duration-300 group-hover:scale-105" /> : <div className="w-full h-full flex items-center justify-center text-gray-700"><Tag size={24} /></div>}
                                            {b.tags && <div className="absolute top-3 left-3"><span className="bg-blue-600 text-white text-[10px] font-medium px-2.5 py-1 rounded">{b.tags.split(',')[0]}</span></div>}
                                        </div>
                                        <div className="p-5 flex flex-col flex-grow">
                                            <div className="flex items-center gap-3 text-[10px] text-gray-600 mb-3">
                                                <span className="flex items-center gap-1"><Calendar size={11} />{new Date(b.publishedDate).toLocaleDateString('tr-TR')}</span>
                                                <span className="flex items-center gap-1"><User size={11} />{b.author}</span>
                                            </div>
                                            <h2 className="text-sm font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors leading-snug">{b.title}</h2>
                                            <p className="text-gray-600 text-xs mb-4 flex-grow line-clamp-2">{truncate(b.content, 120)}</p>
                                            <span className="text-xs font-medium text-blue-400 inline-flex items-center gap-1">Devamını Oku <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" /></span>
                                        </div>
                                    </GlassCard>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-600 py-20 bg-[#161822] rounded-xl border border-[#1E2231]">
                        <Tag size={40} className="mx-auto mb-3 opacity-30" />
                        <p className="text-sm">Henüz blog yazısı eklenmemiş.</p>
                    </div>
                )}
            </div>
            <Footer />
        </main>
    );
}
