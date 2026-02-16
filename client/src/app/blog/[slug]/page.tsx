'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { User, Calendar, ArrowLeft, Share2 } from 'lucide-react';
import Link from 'next/link';

interface BlogPost { id: number; title: string; content: string; author: string; tags: string; slug: string; publishedDate: string; imageUrl?: string; }

export default function BlogDetail() {
    const { slug } = useParams();
    const [blog, setBlog] = useState<BlogPost | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const endpoint = isNaN(Number(slug)) ? `slug/${slug}` : slug;
        fetch(`http://127.0.0.1:5280/api/blog/${endpoint}`)
            .then(r => r.json()).then(d => { setBlog(d); setIsLoading(false); })
            .catch(() => setIsLoading(false));
    }, [slug]);

    if (isLoading) return <div className="min-h-screen bg-[#0F1117] flex items-center justify-center text-gray-600">Yükleniyor...</div>;
    if (!blog) return <div className="min-h-screen bg-[#0F1117] flex items-center justify-center text-gray-600">Yazı bulunamadı.</div>;

    return (
        <main className="min-h-screen bg-[#0F1117]">
            <Navbar />
            <div className="pt-28 pb-20 px-6 max-w-3xl mx-auto">
                <Link href="/blog" className="inline-flex items-center gap-2 text-gray-600 hover:text-white transition-colors mb-10 text-xs font-medium group">
                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Blog Listesine Dön
                </Link>

                <article className="space-y-8">
                    <header className="space-y-5">
                        <div className="flex flex-wrap gap-2 text-xs">
                            <span className="flex items-center gap-1.5 bg-blue-500/10 text-blue-400 px-2.5 py-1 rounded font-medium"><Calendar size={12} /> {new Date(blog.publishedDate).toLocaleDateString('tr-TR')}</span>
                            <span className="flex items-center gap-1.5 bg-[#1E2231] text-gray-400 px-2.5 py-1 rounded font-medium"><User size={12} /> {blog.author}</span>
                        </div>
                        <h1 className="text-2xl md:text-4xl font-bold text-white leading-tight tracking-tight">{blog.title}</h1>
                        {blog.imageUrl && (
                            <div className="relative aspect-[21/9] rounded-xl overflow-hidden border border-[#1E2231]">
                                <Image src={blog.imageUrl} alt={blog.title} fill unoptimized className="object-cover" />
                            </div>
                        )}
                    </header>

                    <div className="text-gray-400 text-sm leading-relaxed whitespace-pre-wrap">{blog.content}</div>

                    <footer className="pt-6 border-t border-[#1E2231]">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap gap-1.5">
                                {blog.tags.split(',').map((t, i) => (
                                    <span key={i} className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded font-medium">#{t.trim()}</span>
                                ))}
                            </div>
                            <button className="flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-white transition-colors"><Share2 size={14} /> Paylaş</button>
                        </div>
                    </footer>
                </article>
            </div>
            <Footer />
        </main>
    );
}
