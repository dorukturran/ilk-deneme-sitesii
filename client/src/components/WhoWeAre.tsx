'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Partner {
    id: number;
    name: string;
    logoUrl: string;
    websiteUrl?: string;
}

export default function WhoWeAre() {
    const [partners, setPartners] = useState<Partner[]>([]);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 4;

    useEffect(() => {
        fetch('http://localhost:5280/api/partners')
            .then(res => res.json())
            .then(data => {
                setPartners(data);
            })
            .catch(err => console.error(err));
    }, []);

    const totalPages = Math.ceil(partners.length / itemsPerPage);
    const currentPartners = partners.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

    const nextPage = () => {
        setCurrentPage((prev) => (prev + 1) % totalPages);
    };

    const prevPage = () => {
        setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
    };

    return (
        <section className="py-24 bg-[#0A0C10] relative overflow-hidden">
            <div className="container-centered">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-6">Biz Kimiz?</h2>
                    <p className="text-xl text-white/60 max-w-3xl mx-auto font-medium leading-relaxed">
                        Son teknolojilerle müşterilerimizin hayallerini gerçeğe dönüştüren yenilikçi çözümler sunuyoruz.
                    </p>
                </div>

                {/* Content Box */}
                <div className="bg-[#13161C] border border-white/5 rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row gap-16 relative overflow-hidden min-h-[500px]">
                    {/* Background Glow Effect */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-blue/5 blur-[100px] rounded-full -z-10" />

                    {/* Left: Text Content */}
                    <div className="lg:w-1/2 flex flex-col justify-center space-y-8">
                        <div>
                            <h3 className="text-3xl font-bold text-white mb-6">Güçlü İş Ortaklıklarımız</h3>
                            <div className="space-y-6 text-white/40 leading-relaxed text-base md:text-lg">
                                <p>
                                    Bizimle çalışan güçlü iş ortaklarımız sayesinde daha hızlı ve etkili çözümler üretiyoruz.
                                    Kosgeb, Teknokent ve çeşitli sanayi odaları gibi güvenilir partnerlerimizle
                                    büyük başarılara imza atıyoruz.
                                </p>
                                <p>
                                    Tecrübeli ve tutkulu tasarımcılar, geliştiriciler ve yöneticilerden oluşan bir ekibiz.
                                    Tüm boyutlardaki işletmelerin hedeflerine ulaşmasına yardımcı olmaya odaklanıyoruz.
                                    Yaratıcılığın başarının anahtarı olduğuna inanıyoruz.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6 pt-4">
                            <Link href="/contact" className="btn-modern-outline inline-flex">
                                Bizimle Tanışın
                            </Link>

                            {/* Pagination Controls */}
                            {partners.length > itemsPerPage && (
                                <div className="flex items-center gap-2 ml-auto lg:ml-0 lg:absolute lg:bottom-16 lg:left-16">
                                    <button
                                        onClick={prevPage}
                                        className="p-3 bg-white/5 border border-white/10 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all"
                                    >
                                        <ChevronLeft size={20} />
                                    </button>
                                    <div className="text-xs font-bold text-white/20 tracking-widest uppercase">
                                        {currentPage + 1} / {totalPages}
                                    </div>
                                    <button
                                        onClick={nextPage}
                                        className="p-3 bg-white/5 border border-white/10 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all"
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right: Partners Grid (2x2) */}
                    <div className="lg:w-1/2 relative min-h-[320px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentPage}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="grid grid-cols-2 gap-4 h-full"
                            >
                                {partners.length > 0 ? (
                                    currentPartners.map((partner) => (
                                        <div
                                            key={partner.id}
                                            className="aspect-[3/2] bg-[#1A1D24] border border-white/5 rounded-2xl flex items-center justify-center p-6 hover:border-primary-blue/30 transition-all duration-300 group shadow-xl"
                                        >
                                            {partner.logoUrl ? (
                                                <img
                                                    src={partner.logoUrl}
                                                    alt={partner.name}
                                                    className="max-w-[80%] max-h-[60%] object-contain grayscale group-hover:grayscale-0 opacity-50 group-hover:opacity-100 transition-all duration-300"
                                                />
                                            ) : (
                                                <span className="text-sm font-bold text-white/30 group-hover:text-white transition-colors">
                                                    {partner.name}
                                                </span>
                                            )}
                                        </div>
                                    ))
                                ) : (
                                    Array.from({ length: 4 }).map((_, i) => (
                                        <div key={i} className="aspect-[3/2] bg-[#1A1D24] border border-white/5 rounded-2xl animate-pulse" />
                                    ))
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </section>
    );
}
