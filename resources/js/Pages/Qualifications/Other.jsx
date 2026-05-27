import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import QualificationLayout from './QualificationLayout';
import QualificationForm from './QualificationForm';

export default function Other({ auth, masters, myQualifications }) {
    const [editingQualification, setEditingQualification] = useState(null);
    const excludeCategories = ['1. 第一種運転免許（一般の運転）', '2. 二輪車免許', 'IPA 国家試験', 'ベンダー資格'];

    const deleteQualification = (id) => {
        if (confirm('本当に削除しますか？')) router.delete(route('qualifications.destroy', id), { preserveScroll: true });
    };

    const filtered = myQualifications.filter(q => q.master && !excludeCategories.includes(q.master.category));
    const grouped = filtered.reduce((acc, q) => {
        const cat = q.master.category;
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(q);
        return acc;
    }, {});

    return (
        <QualificationLayout auth={auth}>
            <Head title="その他の資格・免許" />

            {/* 戻るリンク */}
            <div className="mb-4">
                <a href="/profile" className="text-sm text-gray-500 hover:text-indigo-600 underline">
                    &larr; プロフィール編集へ戻る
                </a>
            </div>

            <h3 className="text-lg font-bold mb-6 text-gray-800">その他の資格・免許</h3>
            
            <div className="mb-8 border-b pb-8">
                <QualificationForm masters={masters} />
            </div>

            <div>
                <h4 className="font-bold text-gray-700 mb-4">登録済み資格</h4>
                {Object.keys(grouped).length > 0 ? Object.entries(grouped).map(([cat, items]) => (
                    <div key={cat} className="mb-6">
                        <h5 className="font-semibold text-indigo-700 border-b border-indigo-200 mb-2 pb-1">{cat}</h5>
                        {items.map(q => (
                            <div key={q.id} className="flex justify-between p-3 bg-white border rounded-md shadow-sm mb-2">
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
                )) : <p className="text-gray-400 text-sm italic">まだ登録されていません。</p>}
            </div>
        </QualificationLayout>
    );
}
