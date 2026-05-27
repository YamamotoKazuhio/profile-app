// resources/js/Pages/Qualifications/ItSkill.jsx
import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import QualificationLayout from './QualificationLayout';
import QualificationForm from './QualificationForm';

export default function ItSkill({ auth, masters, myQualifications }) {
    const [editingQualification, setEditingQualification] = useState(null);
    const allowedCategories = ['IPA 国家試験', 'ベンダー資格'];

    const deleteQualification = (id) => {
        if (confirm('本当に削除しますか？')) router.delete(route('qualifications.destroy', id), { preserveScroll: true });
    };

    const filtered = myQualifications.filter(q => q.master && allowedCategories.includes(q.master.category));
    const grouped = filtered.reduce((acc, q) => {
        const cat = q.master.category;
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(q);
        return acc;
    }, {});

    const sortedCategories = allowedCategories.filter(cat => grouped[cat]);

    return (
        <QualificationLayout auth={auth}>
            <Head title="IT資格の登録" />

            {/* 戻るリンク */}
            <div className="mb-4">
                <a href="/profile" className="text-sm text-gray-500 hover:text-indigo-600 underline">
                    &larr; プロフィール編集へ戻る
                </a>
            </div>

            <h3 className="text-lg font-bold mb-6 text-gray-800">IT資格の登録</h3>
            
            <div className="mb-8 border-b pb-8">
                <QualificationForm masters={masters} />
            </div>

            <div>
                <h4 className="font-bold text-gray-700 mb-4">登録済み資格</h4>
                {sortedCategories.length > 0 ? sortedCategories.map(cat => (
                    <div key={cat} className="mb-6">
                        <h5 className="font-semibold text-indigo-700 border-b border-indigo-200 mb-2 pb-1">{cat}</h5>
                        <div className="space-y-2">
                            {grouped[cat].map(q => (
                                <div key={q.id} className="flex justify-between items-center p-3 bg-white border rounded-md shadow-sm">
                                    <span>
                                        {q.master.name} 
                                        <span className="text-sm text-gray-500 ml-4">取得日: {q.acquisition_date}</span>
                                        {q.expiry_date && (
                                        <span className="text-sm text-red-500 ml-2">有効期限: {q.expiry_date}</span>
                                        )}
                                    </span>
                                    <div className="space-x-3">
                                        <button onClick={() => setEditingQualification(q)} className="text-blue-600 text-sm">編集</button>
                                        <button onClick={() => deleteQualification(q.id)} className="text-red-600 text-sm">削除</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )) : <p className="text-gray-400 text-sm italic">まだ登録されていません。</p>}
            </div>
            {/* モーダルはDriverLicenseと同様のため省略 */}
        </QualificationLayout>
    );
}