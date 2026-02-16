'use client';

import { useState } from 'react';
import { LayoutDashboard, Users, FileText, Settings, LogOut, Package, Star, Handshake, Zap, Video } from 'lucide-react';
import ServicesManagement from '@/components/ServicesManagement';
import ProjectsManagement from '@/components/ProjectsManagement';
import ReferencesManagement from '@/components/ReferencesManagement';
import PartnersManagement from '@/components/PartnersManagement';
import SolutionsManagement from '@/components/SolutionsManagement';
import ContentManagement from '@/components/ContentManagement';

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState('dashboard');

    return (
        <div className="min-h-screen bg-[#0A0C10] flex">
            {/* Sidebar */}
            <aside className="w-72 border-r border-white/5 p-8 flex flex-col pt-12 shrink-0 bg-[#0F1115]">
                <div className="flex items-center gap-4 mb-16 px-2">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black italic shadow-lg shadow-blue-500/20 text-white">D</div>
                    <span className="text-xl font-black italic tracking-tighter uppercase whitespace-nowrap text-white">Admin Paneli</span>
                </div>

                <nav className="flex-grow space-y-2 overflow-y-auto pr-2 custom-scrollbar">
                    <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest px-4 mb-2 mt-4">Genel</div>
                    {[
                        { id: 'dashboard', icon: LayoutDashboard, label: 'Özet' },
                        { id: 'settings', icon: Settings, label: 'Site Ayarları' },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all ${activeTab === item.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
                        >
                            <item.icon size={18} /> {item.label}
                        </button>
                    ))}

                    <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest px-4 mb-2 mt-8">İçerik Yönetimi</div>
                    {[
                        { id: 'content', icon: Video, label: 'Hero / İletişim' },
                        { id: 'services', icon: Package, label: 'Hizmetler' },
                        { id: 'solutions', icon: Zap, label: 'Çözümler' },
                        { id: 'projects', icon: FileText, label: 'Projeler' },
                        { id: 'references', icon: Star, label: 'Referanslar' },
                        { id: 'partners', icon: Handshake, label: 'İş Ortakları' },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all ${activeTab === item.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
                        >
                            <item.icon size={18} /> {item.label}
                        </button>
                    ))}
                </nav>

                <div className="mt-auto pt-6 border-t border-white/5">
                    <button
                        onClick={() => window.location.href = '/'}
                        className="w-full flex items-center gap-4 px-6 py-4 text-xs font-bold uppercase tracking-widest text-red-400/50 hover:text-red-400 transition-all rounded-2xl hover:bg-red-500/5"
                    >
                        <LogOut size={18} /> Oturumu Kapat
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-12 overflow-y-auto h-screen">
                <header className="flex justify-between items-end mb-12">
                    <div>
                        <h1 className="text-5xl font-black tracking-tighter uppercase italic leading-none text-white">
                            {activeTab === 'services' && 'Hizmet Yönetimi'}
                            {activeTab === 'projects' && 'Proje Portfolyosu'}
                            {activeTab === 'references' && 'Referans Listesi'}
                            {activeTab === 'partners' && 'İş Ortakları'}
                            {activeTab === 'solutions' && 'Kurumsal Çözümler'}
                            {activeTab === 'content' && 'Genel İçerik'}
                            {activeTab === 'settings' && 'Ayarlar'}
                            {activeTab === 'dashboard' && 'Genel Bakış'}
                        </h1>
                        <p className="text-white/20 text-[10px] font-bold mt-3 uppercase tracking-[0.3em]">
                            Admin Panel v2.0 | Aktif Kullanıcı: Admin
                        </p>
                    </div>
                </header>

                <div className="max-w-7xl pb-20">
                    {activeTab === 'services' && <ServicesManagement />}
                    {activeTab === 'projects' && <ProjectsManagement />}
                    {activeTab === 'references' && <ReferencesManagement />}
                    {activeTab === 'partners' && <PartnersManagement />}
                    {activeTab === 'solutions' && <SolutionsManagement />}
                    {activeTab === 'content' && <ContentManagement />}

                    {['dashboard'].includes(activeTab) && (
                        <div className="glass-admin py-32 text-center text-white/10 uppercase tracking-[0.5em] font-black italic text-xl flex flex-col items-center gap-4">
                            <LayoutDashboard size={48} className="opacity-20" />
                            Özet paneli yakında güncellenecek
                        </div>
                    )}
                    {['settings'].includes(activeTab) && (
                        <div className="glass-admin py-32 text-center text-white/10 uppercase tracking-[0.5em] font-black italic text-xl flex flex-col items-center gap-4">
                            <Settings size={48} className="opacity-20" />
                            Site ayarları yakında eklenecek
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
