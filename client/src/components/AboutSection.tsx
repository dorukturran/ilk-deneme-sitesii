'use client';

import { BarChart3, Users2, ShieldCheck } from 'lucide-react';

const stats = [
    { label: 'DELIVERED PROJECTS', val: '500+', icon: BarChart3 },
    { label: 'HAPPY CLIENTS', val: '120+', icon: Users2 },
    { label: 'ENGINEERING YEARS', val: '15+', icon: ShieldCheck },
];

export default function AboutSection() {
    return (
        <section className="section-padding bg-[#0A0C10] overflow-hidden">
            <div className="container-centered">
                <div className="max-w-4xl mb-24">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6 text-[10px] font-bold text-primary-blue uppercase tracking-widest">
                        Corporate Vision
                    </div>
                    <h2 className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tighter mb-10 italic uppercase">
                        Teknolojinin <br />
                        <span className="text-white/20 not-italic">Gücüne İnanıyoruz.</span>
                    </h2>
                    <p className="text-xl text-white/40 font-medium leading-relaxed max-w-2xl mx-auto">
                        Doesta, dijital dönüşüm yolculuğunuzda size rehberlik eden, yenilikçi ve güvenilir bir teknoloji partneridir.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                    {stats.map((s, i) => (
                        <div key={i} className="glass-modern flex flex-col items-center py-12">
                            <div className="p-4 bg-primary-blue/10 text-primary-blue rounded-2xl mb-8">
                                <s.icon size={28} />
                            </div>
                            <div className="text-4xl font-black text-white italic tracking-tighter mb-2 uppercase">{s.val}</div>
                            <div className="text-[10px] font-bold text-white/20 tracking-[0.3em] uppercase">{s.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
