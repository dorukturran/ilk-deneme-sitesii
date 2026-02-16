'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, X, Calendar, Tag, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, animate, useTransform } from 'framer-motion';

export default function RecentWork() {
    const [projects, setProjects] = useState<any[]>([]);
    const [selectedProject, setSelectedProject] = useState<any>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetch('http://127.0.0.1:5280/api/projects')
            .then(res => res.json())
            .then(data => {
                // Demo için veriyi çoğaltalım ki carousel dolu görünsün
                const extendedData = [...data, ...data, ...data].slice(0, 10);
                if (data.length > 0) setProjects(extendedData);
                else setProjects([]); // Eğer veri yoksa boş kalsın
            })
            .catch(() => {
                const demos = [
                    { id: 1, title: 'Smart Industrial Center', category: 'Otomasyon', imageUrl: '', description: 'Endüstriyel tesisler için yapay zeka destekli otonom yönetim sistemi.' },
                    { id: 2, title: 'Finance Mobile Hub', category: 'Mobil Geliştirme', imageUrl: '', description: 'Yüksek güvenlikli, gerçek zamanlı veri analizi yapan finans platformu.' },
                    { id: 3, title: 'Enterprise Portal', category: 'Web Çözümleri', imageUrl: '', description: 'Kurumsal kaynak planlaması (ERP) odaklı merkezi web portalı.' },
                ];
                setProjects([...demos, ...demos, ...demos]);
            });
    }, []);

    return (
        <section className="section-padding bg-[#0A0C10] overflow-hidden">
            <div className="container-centered mb-12">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6 text-[10px] font-bold text-primary-blue uppercase tracking-widest">
                            Selected Projects
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-white">
                            Portfolyo <span className="text-white/20 text-2xl not-italic tracking-normal ml-2">(Sürükle & Kaydır)</span>
                        </h2>
                    </div>
                    <Link href="/projects" className="btn-modern-outline px-8 hidden md:inline-flex">Tüm Projelerimiz</Link>
                </div>
            </div>

            {/* Slider Container */}
            <div className="w-full relative pl-[5vw] md:pl-[10vw]">
                <motion.div
                    ref={containerRef}
                    className="flex gap-6 cursor-grab active:cursor-grabbing pb-20"
                    drag="x"
                    dragConstraints={{ right: 0, left: -2000 }} // Dinamik hesaplanabilir ama şimdilik sabit
                    whileTap={{ cursor: "grabbing" }}
                >
                    {projects.map((p, index) => (
                        <motion.div
                            key={`${p.id}-${index}`}
                            onClick={() => setSelectedProject(p)}
                            className="group relative flex-shrink-0 w-[280px] md:w-[350px] aspect-[3/4] rounded-[2rem] bg-[#0F1115] border border-white/5 overflow-hidden hover:border-primary-blue/50 transition-all duration-500"
                        >
                            {/* Image Background */}
                            <div className="absolute inset-0">
                                <div
                                    className="w-full h-full bg-cover bg-center grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-60 transition-all duration-700 transform group-hover:scale-110"
                                    style={{ backgroundImage: `url(${p.imageUrl || '/project-placeholder.jpg'})` }}
                                ></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                            </div>

                            {/* Content */}
                            <div className="absolute inset-x-0 bottom-0 p-8 z-10 flex flex-col items-start">
                                <span className="text-primary-blue text-[9px] font-black tracking-[0.3em] uppercase mb-2 opacity-80">
                                    {p.category}
                                </span>
                                <h3 className="text-2xl font-bold text-white uppercase italic tracking-tighter leading-none mb-4 group-hover:text-primary-blue transition-colors">
                                    {p.title}
                                </h3>

                                <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                    <ArrowUpRight size={18} className="text-white" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Mobile 'View All' Button */}
                <div className="container-centered md:hidden mt-8">
                    <Link href="/projects" className="btn-modern-outline w-full justify-center">Tüm Projelerimiz</Link>
                </div>
            </div>

            {/* Project Details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-4xl bg-[#0F1115] border border-white/10 rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl"
                        >
                            <div
                                className="w-full md:w-1/2 aspect-square md:aspect-auto bg-cover bg-center grayscale"
                                style={{ backgroundImage: `url(${selectedProject.imageUrl || '/project-placeholder.jpg'})` }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent md:hidden" />
                            </div>

                            <div className="flex-grow p-12 flex flex-col justify-center relative">
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-8 right-8 p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-white transition-all"
                                >
                                    <X size={24} />
                                </button>

                                <div className="space-y-8">
                                    <div>
                                        <span className="text-primary-blue text-[10px] font-black tracking-[0.3em] uppercase mb-4 flex items-center gap-2">
                                            <Tag size={12} /> {selectedProject.category}
                                        </span>
                                        <h3 className="text-4xl md:text-5xl font-black text-white italic uppercase tracking-tighter leading-none mb-4">
                                            {selectedProject.title}
                                        </h3>
                                        <div className="flex items-center gap-4 text-white/30 text-[10px] font-bold uppercase tracking-widest">
                                            <Calendar size={12} /> 2026 DOESTA
                                        </div>
                                    </div>

                                    <p className="text-lg text-white/50 leading-relaxed italic border-l-2 border-primary-blue pl-6">
                                        {selectedProject.description}
                                    </p>

                                    <div className="flex gap-4 pt-4">
                                        {selectedProject.link && (
                                            <a href={selectedProject.link} target="_blank" className="btn-modern !px-10 flex items-center gap-2">
                                                <ExternalLink size={18} /> Projeyi Gör
                                            </a>
                                        )}
                                        <button onClick={() => setSelectedProject(null)} className="btn-modern-outline !px-10">Kapat</button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
