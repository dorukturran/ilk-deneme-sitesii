'use client';

import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactSection() {
    return (
        <section className="section-spacing bg-agency-bg">
            <div className="site-container">
                <div className="glass-agency p-12 md:p-24 border-white/5">
                    <div className="grid lg:grid-cols-12 gap-24 items-start">
                        {/* Info Column */}
                        <div className="lg:col-span-5">
                            <div className="flex items-center gap-3 mb-10">
                                <div className="w-12 h-[2px] bg-agency-primary"></div>
                                <span className="text-agency-primary text-[11px] font-extrabold tracking-[0.5em] uppercase">İLETİŞİM</span>
                            </div>
                            <h2 className="h2-agency text-white mb-10 italic font-medium lowercase">
                                Geleceği<br />
                                <span className="text-white not-italic font-bold uppercase">birlikte inşa edelim.</span>
                            </h2>
                            <p className="text-agency mb-16 max-w-md">
                                Projeleriniz için uzman ekibimizden teklif almak veya teknolojik danışmanlık hizmetlerimizden faydalanmak üzere bizimle iletişime geçin.
                            </p>

                            <div className="space-y-10">
                                {[
                                    { icon: Mail, label: "E-POSTA ADRESİ", val: "hello@doesta.net" },
                                    { icon: Phone, label: "İLETİŞİM HATTI", val: "+90 212 --- -- --" },
                                    { icon: MapPin, label: "GENEL MERKEZ", val: "İstanbul, Türkiye" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-6 group">
                                        <div className="w-14 h-14 bg-white/[0.03] border border-white/5 rounded-xl flex items-center justify-center text-agency-primary group-hover:bg-agency-primary group-hover:text-white transition-all">
                                            <item.icon size={20} />
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-bold text-agency-muted tracking-widest mb-1">{item.label}</div>
                                            <div className="text-[15px] font-bold text-white tracking-widest italic">{item.val}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Form Column */}
                        <div className="lg:col-span-7">
                            <form className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="flex flex-col gap-3">
                                    <label className="text-[10px] font-bold text-agency-muted uppercase tracking-[0.2em] ml-2">İsim Soyisim</label>
                                    <input type="text" className="bg-white/[0.02] border border-white/5 rounded-xl p-5 text-white focus:outline-none focus:border-agency-primary transition-all font-medium text-sm" />
                                </div>
                                <div className="flex flex-col gap-3">
                                    <label className="text-[10px] font-bold text-agency-muted uppercase tracking-[0.2em] ml-2">Kurumsal Email</label>
                                    <input type="email" className="bg-white/[0.02] border border-white/5 rounded-xl p-5 text-white focus:outline-none focus:border-agency-primary transition-all font-medium text-sm" />
                                </div>
                                <div className="md:col-span-2 flex flex-col gap-3">
                                    <label className="text-[10px] font-bold text-agency-muted uppercase tracking-[0.2em] ml-2">Mesajınız</label>
                                    <textarea rows={6} className="bg-white/[0.02] border border-white/5 rounded-xl p-5 text-white focus:outline-none focus:border-agency-primary transition-all font-medium text-sm resize-none"></textarea>
                                </div>
                                <div className="md:col-span-2 mt-4">
                                    <button className="btn-agency w-full flex items-center justify-center gap-4">
                                        FORMU GÖNDER <Send size={20} />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
