'use client';

import { Github, Linkedin, Mail, Twitter, ChevronRight, Activity } from 'lucide-react';
import Link from 'next/link';

const links = [
    { label: 'Hizmetlerimiz', href: '/services' },
    { label: 'Projelerimiz', href: '/projects' },
    { label: 'Blog Yazıları', href: '/blog' },
    { label: 'İletişim', href: '/contact' },
];

export default function Footer() {
    return (
        <footer className="pt-20 pb-10 bg-[#0A0C10] border-t border-white/5">
            <div className="site-container">


                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20 text-center lg:text-left">
                    <div className="lg:col-span-1 border-r border-white/5 pr-8">
                        <Link href="/" className="flex items-center justify-center lg:justify-start gap-4 mb-8 group">
                            <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center font-black text-lg group-hover:rotate-12 transition-transform">D</div>
                            <span className="text-xl font-black text-white italic tracking-tighter uppercase">DOESTA</span>
                        </Link>
                        <p className="text-slate-500 font-medium leading-relaxed italic mb-8">
                            Yazılım ve otomasyonun birleştiği noktada, dünyayı daha akıllı kılıyoruz.
                        </p>
                    </div>

                    <div className="lg:col-span-1 flex flex-col items-center lg:items-start">
                        <h4 className="text-white font-black text-[10px] tracking-[0.3em] uppercase mb-10">NAVİGASYON</h4>
                        <ul className="space-y-4">
                            {links.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-slate-500 hover:text-white transition-colors font-medium flex items-center gap-2 group">
                                        <ChevronRight size={14} className="text-blue-500 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-1 flex flex-col items-center lg:items-start">
                        <h4 className="text-white font-black text-[10px] tracking-[0.3em] uppercase mb-10">LOKASYON</h4>
                        <p className="text-slate-500 font-medium leading-relaxed italic">
                            Altınşehir Mah. Kelebek Sok.<br />
                            No: 14 Ümraniye / İstanbul
                        </p>
                    </div>

                    <div className="lg:col-span-1 flex flex-col items-center lg:items-start">
                        <h4 className="text-white font-black text-[10px] tracking-[0.3em] uppercase mb-10">DURUM</h4>
                        <div className="flex items-center gap-3 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">AKTİF ÇALIŞIYOR</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
