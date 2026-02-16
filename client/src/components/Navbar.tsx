'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-24 flex items-center ${scrolled ? 'bg-[#0A0C10]/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary-blue rounded-xl flex items-center justify-center">
                        <span className="text-white font-black text-xl italic">D</span>
                    </div>
                    <span className="text-2xl font-bold tracking-tighter text-white uppercase italic">Doesta</span>
                </Link>

                {/* Centered Navigation */}
                <div className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
                    {[
                        { label: 'Anasayfa', href: '/' },
                        { label: 'Biz Kimiz', href: '/about' },
                        { label: 'Hizmetler', href: '/services' },
                        { label: 'Portföy', href: '/projects' },
                        { label: 'İletişim', href: '/contact' },
                    ].map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-sm font-semibold text-white/50 hover:text-white transition-all uppercase tracking-widest"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Right Action */}
                <div className="hidden lg:block">
                    <Link href="/contact" className="px-6 py-2.5 bg-primary-blue text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-blue-600 transition-all">
                        Teklif Al
                    </Link>
                </div>

                {/* Mobile placeholder */}
                <button className="lg:hidden text-white"><Menu size={28} /></button>
            </div>
        </nav>
    );
}
