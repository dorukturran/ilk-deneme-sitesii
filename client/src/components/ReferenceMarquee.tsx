'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Reference {
    id: number;
    name: string;
    logoUrl: string;
}

export default function ReferenceMarquee() {
    const [references, setReferences] = useState<Reference[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchReferences = async () => {
            try {
                const res = await fetch('http://localhost:5280/api/references');
                if (!res.ok) throw new Error('Network response was not ok');
                const data = await res.json();

                if (data && data.length > 0) {
                    setReferences(data);
                } else {
                    setReferences(DEMO_REFERENCES);
                }
            } catch (err) {
                console.error('Failed to fetch references', err);
                setReferences(DEMO_REFERENCES);
            } finally {
                setIsLoading(false);
            }
        };

        fetchReferences();
    }, []);

    if (isLoading) return null;

    // Marquee için içeriği iki kez yan yana koyuyoruz
    const displayItems = [...references, ...references];

    return (
        <section className="py-24 bg-transparent overflow-hidden relative marquee-section group">

            {/* Header Content */}
            <div className="container-centered text-center mb-16 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight"
                >
                    Güvenilen Referanslarımız
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-white/40 text-lg max-w-2xl mx-auto"
                >
                    Yıllardır birlikte çalıştığımız değerli iş ortaklarımız ve müşterilerimiz
                </motion.p>
            </div>

            {/* Constrained Marquee Area (Sadece bu alan siyah) */}
            <div className="max-w-6xl mx-auto px-4 md:px-6">
                <div className="relative w-full overflow-hidden marquee-mask bg-[#050608] border border-white/5 rounded-[3rem] shadow-3xl">
                    <div className="flex whitespace-nowrap marquee-track">
                        {displayItems.map((ref, index) => (
                            <ReferenceCard key={`ref-${ref.id}-${index}`} reference={ref} />
                        ))}
                        {/* Seamless Loop için ekleme */}
                        {displayItems.map((ref, index) => (
                            <ReferenceCard key={`ref-loop-${ref.id}-${index}`} reference={ref} />
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                .marquee-mask {
                    /* Logoların bu siyah alan içinde yumuşak belirmesi */
                    mask-image: linear-gradient(
                        to right,
                        transparent,
                        black 10%,
                        black 90%,
                        transparent
                    );
                    -webkit-mask-image: linear-gradient(
                        to right,
                        transparent,
                        black 10%,
                        black 90%,
                        transparent
                    );
                    padding: 2.5rem 0;
                }

                .marquee-track {
                    display: flex;
                    width: max-content;
                    animation: marquee-scroll 60s linear infinite;
                    gap: 3rem;
                }

                @keyframes marquee-scroll {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                }

                .marquee-section:hover .marquee-track {
                    animation-play-state: paused;
                }
            `}</style>
        </section>
    );
}

function ReferenceCard({ reference }: { reference: Reference }) {
    return (
        <div className="flex-shrink-0">
            <div className="w-[180px] md:w-[240px] h-[100px] md:h-[140px] bg-white/[0.02] backdrop-blur-sm border border-white/5 rounded-[2.5rem] flex items-center justify-center p-6 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 hover:bg-white/[0.05] hover:border-white/20 transition-all duration-700 cursor-default group relative overflow-hidden shadow-2xl">

                {/* Subtle Interactive Glow */}
                <div className="absolute inset-0 bg-blue-500/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl" />

                <div className="relative z-10 w-full h-full flex items-center justify-center">
                    {reference.logoUrl ? (
                        <img
                            src={reference.logoUrl}
                            alt={reference.name}
                            className="max-w-[70%] max-h-[70%] object-contain filter drop-shadow-md group-hover:scale-110 transition-transform duration-700"
                        />
                    ) : (
                        <span className="text-sm md:text-base font-bold text-white/20 group-hover:text-white/80 transition-colors uppercase tracking-widest text-center truncate px-2">
                            {reference.name}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}

const DEMO_REFERENCES: Reference[] = [
    { id: 101, name: 'Referans 1', logoUrl: '' },
    { id: 102, name: 'Referans 2', logoUrl: '' },
    { id: 103, name: 'Referans 3', logoUrl: '' },
    { id: 104, name: 'Referans 4', logoUrl: '' },
    { id: 105, name: 'Referans 5', logoUrl: '' },
    { id: 106, name: 'Referans 6', logoUrl: '' },
];
