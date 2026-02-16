'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FolderKanban, FileText, MessageSquare, Settings, LogOut, Code, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
    { icon: FolderKanban, label: 'Projeler', href: '/admin/projects' },
    { icon: FileText, label: 'Blog Yazıları', href: '/admin/blog' },
    { icon: Code, label: 'Hizmetler', href: '/admin/services' },
    { icon: MessageSquare, label: 'Mesajlar', href: '/admin/messages' },
    { icon: Settings, label: 'Ayarlar', href: '/admin/settings' },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <div className="w-64 bg-[#0D0F16] border-r border-[#1A1D28] flex flex-col h-screen fixed left-0 top-0">
            {/* Logo */}
            <div className="p-5 border-b border-[#1A1D28]">
                <Link href="/admin" className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">D</div>
                    <span className="text-base font-bold text-white tracking-tight">DOESTA</span>
                    <span className="text-[10px] font-medium text-gray-500 bg-gray-500/10 px-1.5 py-0.5 rounded">Panel</span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
                <p className="text-[10px] font-semibold text-gray-600 uppercase tracking-widest px-3 pt-3 pb-2">Menü</p>
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 text-[13px]",
                                isActive
                                    ? "bg-blue-600/10 text-blue-400"
                                    : "text-gray-500 hover:bg-[#161822] hover:text-gray-300"
                            )}
                        >
                            <item.icon size={18} className={cn(isActive ? "text-blue-400" : "text-gray-600")} />
                            <span className="font-medium">{item.label}</span>
                            {item.label === 'Mesajlar' && (
                                <span className="ml-auto bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">3</span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom */}
            <div className="p-3 border-t border-[#1A1D28] space-y-1">
                <Link
                    href="/"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-500 hover:bg-[#161822] hover:text-gray-300 transition-all text-[13px]"
                >
                    <ExternalLink size={18} className="text-gray-600" />
                    <span className="font-medium">Siteyi Görüntüle</span>
                </Link>
                <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400/70 hover:bg-red-500/10 hover:text-red-400 w-full transition-all text-[13px]">
                    <LogOut size={18} />
                    <span className="font-medium">Çıkış Yap</span>
                </button>
            </div>
        </div>
    );
}
