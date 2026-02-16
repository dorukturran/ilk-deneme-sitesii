'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlassCard from "@/components/ui/GlassCard";
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowLeft, Shield, Rocket, Zap } from 'lucide-react';
import * as LucideIcons from "lucide-react";
import Link from 'next/link';
import AutomationAnimation from '@/components/AutomationAnimation';

interface Service { id: number; title: string; description: string; iconName: string; imageUrl?: string; }

export default function ServiceDetail() {
    const { id } = useParams();
    const [service, setService] = useState<Service | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch(`http://127.0.0.1:5280/api/services/${id}`)
            .then(r => r.json()).then(d => { setService(d); setIsLoading(false); })
            .catch(() => setIsLoading(false));
    }, [id]);

    if (isLoading) return <div className="min-h-screen bg-[#0F1117] flex items-center justify-center text-gray-600">Yükleniyor...</div>;
    if (!service) return <div className="min-h-screen bg-[#0F1117] flex items-center justify-center text-gray-600">Hizmet bulunamadı.</div>;

    const Icon = (LucideIcons as any)[service.iconName] || Zap;

    return (
        <main className="min-h-screen bg-[#0F1117]">
            <Navbar />
            <div className="pt-28 pb-20 px-6 max-w-5xl mx-auto">
                <Link href="/services" className="inline-flex items-center gap-2 text-gray-600 hover:text-white transition-colors mb-10 text-xs font-medium group">
                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Hizmetlere Dön
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                    <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                        <div className="w-11 h-11 bg-blue-500/10 rounded-lg flex items-center justify-center"><Icon size={22} className="text-blue-400" /></div>
                        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{service.title}</h1>
                        <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                        <Link href="/contact" className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-blue-500 transition-all">Teklif Alın</Link>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                        <div className="aspect-square rounded-xl overflow-hidden border border-[#1E2231] bg-[#161822] flex items-center justify-center relative">
                            {service.imageUrl ? (
                                <Image src={service.imageUrl} alt={service.title} fill unoptimized className="object-cover opacity-70" />
                            ) : (
                                <AutomationAnimation />
                            )}
                        </div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { icon: Shield, title: "Güvenilir Çözümler", desc: "En son güvenlik standartlarını kullanarak verilerinizi koruyoruz." },
                        { icon: Rocket, title: "Hızlı Teslimat", desc: "Agile metodolojilerle projelerinizi zamanında teslim ediyoruz." },
                        { icon: Zap, title: "Yüksek Performans", desc: "Hız ve ölçeklenebilirliği her zaman ön planda tutuyoruz." }
                    ].map((item, i) => (
                        <GlassCard key={i} className="p-5 space-y-3">
                            <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center"><item.icon className="text-blue-400" size={16} /></div>
                            <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                            <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                        </GlassCard>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
