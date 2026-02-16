'use client';

import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';

export default function CTASection() {
    return (
        <section className="py-32 bg-[#030303]">
            <div className="site-container">
                <div className="relative bg-[#080808] rounded-[3rem] border border-white/5 p-16 md:p-32 flex flex-col items-center text-center overflow-hidden">
                    {/* Subtle Glow as seen in modern apps */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 blur-[150px] -z-10"></div>

                    <div className="relative z-10 max-w-4xl">
                        <div className="flex justify-center mb-12">
                            <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center text-blue-500 border border-blue-500/20">
                                <Mail size={32} />
                            </div>
                        </div>
                        <h2 className="text-5xl md:text-8xl font-bold text-white tracking-tighter uppercase italic leading-[0.95] mb-12">
                            Geleceğinizi<br />
                            <span className="text-white/20 not-italic">Dijitalleştirin.</span>
                        </h2>
                        <p className="text-white/30 text-xl font-medium mb-16 max-w-2xl mx-auto italic">
                            İşletmenizi modern teknoloji ile tanıştırmak ve sektörel dönüşüme liderlik etmek için uzman kadromuzla yanınızdayız.
                        </p>
                        <Link href="/contact" className="bg-blue-500 text-white px-16 py-5 rounded-full text-xs font-black uppercase tracking-[0.3em] hover:bg-blue-600 transition-all shadow-2xl shadow-blue-500/20 active:scale-95">
                            Teklif Al <ArrowRight className="inline-block ml-3" size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
