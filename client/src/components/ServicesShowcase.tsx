'use client';

import { useEffect, useState } from 'react';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AutomationAnimation from './AutomationAnimation';

interface Service {
    id: number;
    title: string;
    description: string;
    iconName: string;
    techStack?: string;
    imageUrl?: string;
}

export default function ServicesShowcase() {
    const [services, setServices] = useState<Service[]>([]);

    useEffect(() => {
        fetch('http://localhost:5280/api/services')
            .then(res => res.json())
            .then(data => setServices(data))
            .catch(err => console.error(err));
    }, []);

    // Helper to get icon dynamically
    const getIcon = (name: string): LucideIcon => {
        // @ts-ignore
        return Icons[name] || Icons.Box;
    };

    if (services.length === 0) return null;

    return (
        <section className="section-padding bg-[#0A0C10] relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-blue/5 blur-[150px] rounded-full -z-10" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/5 blur-[150px] rounded-full -z-10" />

            <div className="container-centered">
                <div className="flex flex-col lg:flex-row gap-20 w-full items-start">

                    {/* Left: Typography & Description */}
                    <div className="lg:w-2/5 sticky top-32 h-fit">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-sm">
                            <Icons.Sparkles size={14} className="text-primary-blue" />
                            <span className="text-xs font-bold text-white/80 tracking-widest uppercase">Neden Biz?</span>
                        </div>

                        <h2 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-[0.9]">
                            DOESTA<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-blue via-blue-400 to-white/50 animate-gradient-x">FARKI</span>
                        </h2>

                        <p className="text-xl text-white/50 font-medium leading-relaxed mb-10 max-w-lg">
                            Sıradan olana değil, olağanüstü olana odaklanıyoruz. <br />
                            <span className="text-white/80">İnovasyon, hız ve mükemmellik</span> kodlarımızın DNA'sında var.
                        </p>

                        <div className="flex items-center gap-4">
                            <div className="w-16 h-1 bg-primary-blue rounded-full" />
                            <div className="w-4 h-1 bg-white/20 rounded-full" />
                            <div className="w-1 h-1 bg-white/10 rounded-full" />
                        </div>
                    </div>

                    {/* Right: Cards Grid */}
                    <div className="lg:w-3/5 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {services.map((service, i) => {
                            const Icon = getIcon(service.iconName);
                            return (
                                <div key={service.id} className="glass-modern group hover:-translate-y-2 rounded-[2rem] bg-white/[0.02] border border-white/5 hover:border-primary-blue/20 transition-all duration-500 overflow-hidden flex flex-col">

                                    {/* Visual Area: Image or Animation */}
                                    <div className="h-48 w-full relative overflow-hidden bg-white/5">
                                        {service.imageUrl ? (
                                            <img
                                                src={service.imageUrl}
                                                alt={service.title}
                                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                            />
                                        ) : (
                                            <AutomationAnimation />
                                        )}

                                        {/* Icon Badge Overlay */}
                                        <div className="absolute top-4 right-4 w-12 h-12 bg-black/40 backdrop-blur-md rounded-xl flex items-center justify-center border border-white/10 group-hover:border-primary-blue/50 transition-colors">
                                            <Icon size={20} className="text-white group-hover:text-primary-blue transition-colors" />
                                        </div>
                                    </div>

                                    <div className="p-8 flex flex-col flex-grow">
                                        <h3 className="text-2xl font-bold text-white mb-3 tracking-tighter group-hover:text-primary-blue transition-colors">{service.title}</h3>
                                        <p className="text-white/40 text-sm leading-relaxed mb-6 font-medium flex-grow">{service.description}</p>

                                        {/* Tech Stack Icons */}
                                        {service.techStack && (
                                            <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5 mt-auto">
                                                {service.techStack.split(',').map((tech, idx) => (
                                                    <span key={idx} className="text-[10px] font-bold text-white/30 px-3 py-1.5 bg-white/5 rounded-full uppercase tracking-wider hover:bg-white/10 hover:text-white/60 transition-colors cursor-default">
                                                        {tech.trim()}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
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
