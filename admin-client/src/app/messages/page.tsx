'use client';

import { useState, useEffect } from 'react';
import GlassCard from "@/components/ui/GlassCard";
import { Mail, CheckCircle, Trash } from "lucide-react";

interface Message { id: number; name: string; email: string; subject: string; message: string; isRead: boolean; sentDate: string; }

export default function AdminMessages() {
    const [messages, setMessages] = useState<Message[]>([]);

    useEffect(() => { fetchMessages(); }, []);
    const fetchMessages = async () => { try { const r = await fetch('http://localhost:5280/api/messages'); setMessages(await r.json()); } catch { } };
    const markAsRead = async (id: number) => { await fetch(`http://localhost:5280/api/messages/${id}/read`, { method: 'PUT' }); fetchMessages(); };
    const deleteMessage = async (id: number) => { if (!confirm('Bu mesajı silmek istiyor musunuz?')) return; await fetch(`http://localhost:5280/api/messages/${id}`, { method: 'DELETE' }); fetchMessages(); };

    return (
        <div>
            <div className="mb-6">
                <h1 className="text-xl font-bold text-white">Gelen Kutusu</h1>
                <p className="text-gray-600 text-xs">Form mesajlarını yönetin.</p>
            </div>

            <div className="space-y-2">
                {messages.length === 0 && <p className="text-gray-600 text-sm text-center py-12">Henüz mesaj yok.</p>}
                {messages.map((msg) => (
                    <GlassCard key={msg.id} className={`p-4 ${!msg.isRead ? 'border-blue-500/30 bg-blue-500/5' : ''}`}>
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${!msg.isRead ? 'bg-blue-500/10' : 'bg-[#1E2231]'}`}>
                                    <Mail size={14} className={!msg.isRead ? 'text-blue-400' : 'text-gray-600'} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-white">{msg.subject}</h3>
                                    <p className="text-[10px] text-gray-500">{msg.name} · {msg.email}</p>
                                </div>
                            </div>
                            <span className="text-[10px] text-gray-600">{new Date(msg.sentDate).toLocaleDateString("tr-TR")}</span>
                        </div>
                        <div className="bg-[#0F1117] rounded-lg p-3 text-gray-400 text-xs mb-3 whitespace-pre-wrap">{msg.message}</div>
                        <div className="flex gap-3 justify-end">
                            {!msg.isRead && (
                                <button onClick={() => markAsRead(msg.id)} className="flex items-center gap-1.5 text-[11px] text-blue-400 hover:text-blue-300 font-medium">
                                    <CheckCircle size={13} /> Okundu
                                </button>
                            )}
                            <button onClick={() => deleteMessage(msg.id)} className="flex items-center gap-1.5 text-[11px] text-red-400/70 hover:text-red-400 font-medium">
                                <Trash size={13} /> Sil
                            </button>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
}
