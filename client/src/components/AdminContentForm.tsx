'use client';

import { useState, useEffect } from 'react';

export default function AdminContentForm() {
    const [formData, setFormData] = useState({
        Title: '',
        Description: '',
        Phone: ''
    });
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetch('http://localhost:5280/api/content')
            .then(res => res.json())
            .then(data => {
                if (data) {
                    setFormData(data);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('Kaydediliyor...');

        try {
            const res = await fetch('http://localhost:5280/api/content', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setMessage('Başarıyla güncellendi!');
            } else {
                setMessage('Hata oluştu.');
            }
        } catch (error) {
            setMessage('Bağlantı hatası.');
        }
    };

    if (loading) return <div>Yükleniyor...</div>;

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg max-w-2xl mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Ana Sayfa Düzenle</h2>

            {message && <div className={`p-3 mb-4 rounded ${message.includes('Hata') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{message}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Başlık (Title)</label>
                    <input
                        type="text"
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 outline-none text-black"
                        value={formData.Title}
                        onChange={(e) => setFormData({ ...formData, Title: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
                    <input
                        type="text"
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 outline-none text-black"
                        value={formData.Phone}
                        onChange={(e) => setFormData({ ...formData, Phone: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama</label>
                    <textarea
                        rows={4}
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 outline-none text-black"
                        value={formData.Description}
                        onChange={(e) => setFormData({ ...formData, Description: e.target.value })}
                    />
                </div>

                <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition font-bold">
                    Güncelle
                </button>
            </form>
        </div>
    );
}
