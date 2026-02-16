'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import * as Icons from 'lucide-react';

interface Solution {
    id: number;
    title: string;
    description: string;
    iconName?: string;
    linkUrl?: string;
}

export default function CorporateSolutionsList() {
    const [solutions, setSolutions] = useState<Solution[]>([]);

    useEffect(() => {
        fetch('http://localhost:5280/api/solutions')
            .then(res => res.json())
            .then(data => setSolutions(data))
            .catch(err => console.error(err));
    }, []);

    const getIcon = (name: string) => {
        // @ts-ignore
        return Icons[name] || Icons.Zap;
    };

    if (solutions.length === 0) return null;

    return (
        <section className="section-padding bg-[#0A0C10] relative">
            <div className="container-centered">
                <div className="w-full max-w-5xl">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-16 text-left border-l-4 border-primary-blue pl-6 uppercase italic">
                        Kurumsal Çözümler
                    </h2>

                    <div className="flex flex-col gap-4">
                        {solutions.map((sol, i) => {
                            const Icon = sol.iconName ? getIcon(sol.iconName) : Icons.Zap;
                            return (
                                <div key={sol.id} className="group relative bg-white/[0.02] border border-white/5 rounded-3xl p-8 md:p-10 hover:bg-white/[0.05] hover:border-primary-blue/30 transition-all duration-300">
                                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">

                                        <div className="flex items-center gap-6">
                                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-primary-blue group-hover:scale-110 transition-transform">
                                                <Icon size={24} />
                                            </div>
                                            <div>
                                                <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-primary-blue transition-colors">
                                                    {sol.title}
                                                </h3>
                                                <p className="text-white/40 text-sm md:text-base max-w-xl">
                                                    {sol.description}
                                                </p>
                                            </div>
                                        </div>

                                        <Link
                                            href={sol.linkUrl || '#'}
                                            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover:bg-primary-blue group-hover:text-white group-hover:border-transparent transition-all"
                                        >
                                            <ArrowRight size={20} />
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
