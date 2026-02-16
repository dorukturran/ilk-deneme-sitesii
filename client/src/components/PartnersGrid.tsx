'use client';

import { useEffect, useState } from 'react';

interface Partner {
    id: number;
    name: string;
    logoUrl: string;
    websiteUrl?: string;
}

export default function PartnersGrid() {
    const [partners, setPartners] = useState<Partner[]>([]);

    useEffect(() => {
        fetch('http://localhost:5280/api/partners')
            .then(res => res.json())
            .then(data => setPartners(data))
            .catch(err => console.error(err));
    }, []);

    if (partners.length === 0) return null;

    return (
        <section className="py-24 bg-[#0A0C10] border-t border-white/5">
            <div className="container-centered">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-white uppercase italic">Güçlü İş Ortaklıklarımız</h2>
                    <div className="w-10 h-1 bg-primary-blue mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full">
                    {partners.map((partner) => (
                        <a
                            key={partner.id}
                            href={partner.websiteUrl || '#'}
                            target={partner.websiteUrl ? "_blank" : "_self"}
                            className="aspect-square bg-[#0F1115] border border-white/5 rounded-2xl flex items-center justify-center p-6 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 hover:scale-105 hover:border-primary-blue/30 transition-all duration-300"
                        >
                            {partner.logoUrl ? (
                                <img src={partner.logoUrl} alt={partner.name} className="max-w-full max-h-full object-contain" />
                            ) : (
                                <span className="text-xs font-bold text-white/50">{partner.name}</span>
                            )}
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
