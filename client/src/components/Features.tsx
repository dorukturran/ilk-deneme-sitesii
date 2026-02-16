'use client';

import { useState, useEffect } from 'react';
import {
    Code, Smartphone, Zap, Shield, ChevronRight, X,
    Layers, Globe, Mail, Search, Database, Cloud
} from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap: any = {
    'Code': Code,
    'Smartphone': Smartphone,
    'Zap': Zap,
    'Shield': Shield,
    'Layers': Layers,
    'Globe': Globe,
    'Mail': Mail,
    'Search': Search,
    'Database': Database,
    'Cloud': Cloud
};

export default function Features() {
    const [services, setServices] = useState<any[]>([]);
    const [selectedService, setSelectedService] = useState<any>(null);

    useEffect(() => {
        fetch('http://127.0.0.1:5280/api/services')
            .then(res => res.json())
            .then(data => setServices(data))
            .catch(() => {
                // Fallback static data
                setServices([
                    {
                        id: 1,
                        title: 'Yazılım Geliştirme',
                        icon: 'Code',
                        description: 'İş süreçlerinizi optimize eden kurumsal çözümler.',
                        longDescription: 'Kurumsal yazılım geliştirme süreçlerimizde; mikroservis mimarileri, yüksek performanslı veritabanları ve ölçeklenebilir bulut altyapıları kullanıyoruz. İşletmenizin verimliliğini artıran otonom sistemler sağlıyoruz.'
                    },
                    {
                        id: 2,
                        title: 'Mobil Uygulama',
                        icon: 'Smartphone',
                        description: 'iOS ve Android native performanslı appler.',
                        longDescription: 'Yüksek kullanıcı deneyimi (UX) odaklı, React Native ve Flutter tabanlı hibrit veya Swift/Kotlin tabanlı native mobil uygulamalar geliştiriyoruz.'
                    },
                    {
                        id: 3,
                        title: 'Süreç Otomasyonu',
                        icon: 'Zap',
                        description: 'Operasyonel hızı artıran yapay zeka destekli sistemler.',
                        longDescription: 'Tekrar eden iş süreçlerinizi RPA ve AI destekli algoritmalarla otomatikleştirerek hata payını sıfıra indiriyoruz.'
                    },
                    {
                        id: 4,
                        title: 'Siber Güvenlik',
                        icon: 'Shield',
                        description: 'Dijital varlıklarınızı sızmalara karşı koruyoruz.',
                        longDescription: 'Penetrasyon testleri, ağ güvenliği ve şifreleme protokolleri ile kurumsal verilerinizin her an güvende kalmasını sağlıyoruz.'
                    },
                ]);
            });
    }, []);

    return (
        <section className="section-padding bg-[#0A0C10]">
            <div className="container-centered">
                <div className="mb-24">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6 text-[10px] font-bold text-primary-blue uppercase tracking-widest">
                        What We Do
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-white text-center">Hizmetlerimiz</h2>
                    <div className="w-20 h-1.5 bg-primary-blue mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
                    {services.map((s) => {
                        const Icon = iconMap[s.icon] || Code;
                        return (
                            <div
                                key={s.id}
                                onClick={() => setSelectedService(s)}
                                className="glass-modern flex flex-col items-center group text-center cursor-pointer hover:bg-white/[0.05]"
                            >
                                <div className="w-16 h-16 bg-primary-blue/10 text-primary-blue rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary-blue group-hover:text-white transition-all">
                                    <Icon size={28} />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-4 uppercase tracking-tighter">{s.title}</h4>
                                <p className="text-white/40 text-sm leading-relaxed mb-8">{s.description}</p>
                                <div className="text-[10px] font-bold text-primary-blue uppercase tracking-widest mt-auto group-hover:underline">Detayları İncele</div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Modal - V14 Detail View */}
            <AnimatePresence>
                {selectedService && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedService(null)}
                            className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-2xl bg-[#0F1115] border border-white/10 rounded-[3rem] p-12 overflow-hidden"
                        >
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary-blue/10 blur-[100px] -z-10" />

                            <div className="flex justify-between items-start mb-10">
                                <div className="w-20 h-20 bg-primary-blue text-white rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-500/20">
                                    {(() => {
                                        const Icon = iconMap[selectedService.icon] || Code;
                                        return <Icon size={40} />;
                                    })()}
                                </div>
                                <button
                                    onClick={() => setSelectedService(null)}
                                    className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-white transition-all"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <h3 className="text-5xl font-black text-white italic uppercase tracking-tighter mb-8 leading-none">
                                {selectedService.title}
                            </h3>

                            <div className="space-y-6 text-xl text-white/50 leading-relaxed italic mb-12">
                                {selectedService.longDescription || selectedService.description}
                            </div>

                            <div className="flex gap-4">
                                <Link href="/contact" className="btn-modern !px-12 flex-grow sm:flex-grow-0">Teklif Alın</Link>
                                <button
                                    onClick={() => setSelectedService(null)}
                                    className="btn-modern-outline !px-12 flex-grow sm:flex-grow-0"
                                >
                                    Kapat
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
