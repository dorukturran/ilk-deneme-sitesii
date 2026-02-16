'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';

interface HeroContent {
    Title: string;
    Description: string;
    VideoUrl?: string; // Can be a full URL from Admin or just empty
}

export default function Hero() {
    const [content, setContent] = useState<HeroContent | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const defaults = {
            Title: "Dijital Dünyayı\nBirlikte Şekillendirelim.",
            Description: "Doesta, kurumsal vizyonunuzu inovatif yazılım mimarileri ve kusursuz kullanıcı deneyimi ile gerçeğe dönüştürür.",
            VideoUrl: "https://videos.pexels.com/video-files/3129957/3129957-hd_1920_1080_25fps.mp4"
        };

        fetch('http://localhost:5280/api/content')
            .then(res => res.json())
            .then(data => {
                setContent({
                    ...defaults,
                    ...data,
                    VideoUrl: data.VideoUrl || defaults.VideoUrl
                });
            })
            .catch(() => setContent(defaults));
    }, []);

    if (!content) return null;

    return (
        <section ref={containerRef} className="relative min-h-screen w-full overflow-hidden flex items-center bg-[#0A0C10] pt-20 lg:pt-0">

            {/* Background Light Effects */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-blue/10 blur-[150px] rounded-full -z-10" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full -z-10" />

            <div className="container-centered w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* LEFT COLUMN: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex flex-col items-start text-left z-20 order-2 lg:order-1"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-md">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-xs font-bold text-white/80 tracking-widest uppercase">Geleceğin Teknolojisi</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 leading-[0.95]">
                            {content.Title.split('\n').map((line, i) => (
                                <span key={i} className="block">
                                    {i === 1 ? <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-blue to-purple-400">{line}</span> : line}
                                </span>
                            ))}
                        </h1>

                        <p className="text-lg md:text-xl text-white/60 max-w-xl mb-10 font-light leading-relaxed">
                            {content.Description}
                        </p>

                        <div className="flex flex-wrap gap-5">
                            <Link href="/projects" className="btn-modern group">
                                Projelerimizi İncele
                            </Link>
                            <Link href="/contact" className="btn-modern-outline group flex items-center gap-3">
                                İletişime Geç
                                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                            </Link>
                        </div>
                    </motion.div>

                    {/* RIGHT COLUMN: Video */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-[2rem] overflow-hidden border border-white/10 group order-1 lg:order-2"
                    >
                        {/* Video Container with Glow */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary-blue/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />

                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
                            onError={(e) => (e.currentTarget.style.display = 'none')}
                        >
                            <source src={content.VideoUrl} type="video/mp4" />
                        </video>

                        {/* Glass Overlay on Video Bottom */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent z-20 flex items-end justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                                    <Play size={16} className="text-white fill-white" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-white uppercase tracking-wider">Tanıtım Filmi</p>
                                    <p className="text-[10px] text-white/60">Doesta Dünyasını Keşfedin</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
