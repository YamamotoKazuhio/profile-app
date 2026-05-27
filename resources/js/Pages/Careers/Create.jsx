/**
 * ITスキル選択・登録コンポーネント
 * resources/js/Pages/Careers/Create.jsx
 */
import React, { useState } from 'react';
import { useForm, Head, Link } from '@inertiajs/react';

export default function Create({ itQualifications }) {
    const { data, setData, post, processing } = useForm({
        category: '',
        subcategory: '',
        skill_name: '',
        display_order: 0,
    });

    const [openCategory, setOpenCategory] = useState(null);

    const toggleAccordion = (category) => {
        setOpenCategory(openCategory === category ? null : category);
    };

    // 資格を選択した際にフォームに反映
    const selectQualification = (qual) => {
        setData({
            category: qual.category || '未分類',
            subcategory: 'IT資格より選択',
            skill_name: qual.name,
            display_order: 10,
        });
    };

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">スキル新規登録（IT資格から選択）</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* 左側：IT資格アコーディオン */}
                <div className="bg-white p-4 border rounded shadow-sm">
                    <h2 className="font-bold mb-4">IT資格一覧</h2>
                    {Object.entries(itQualifications).map(([category, quals]) => (
                        <div key={category} className="mb-2 border rounded">
                            <button 
                                onClick={() => toggleAccordion(category)}
                                className="w-full text-left p-3 bg-gray-50 font-semibold flex justify-between"
                            >
                                {category} <span>{openCategory === category ? '▲' : '▼'}</span>
                            </button>
                            {openCategory === category && (
                                <div className="p-2 space-y-1">
                                    {quals.map(qual => (
                                        <button key={qual.id} onClick={() => selectQualification(qual)} className="w-full text-left p-2 hover:bg-indigo-50 border-b">
                                            {qual.name}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* 右側：登録フォーム */}
                <form onSubmit={(e) => { e.preventDefault(); post(route('admin.skills.store')); }} className="space-y-4">
                    <input type="text" placeholder="カテゴリ" value={data.category} onChange={e => setData('category', e.target.value)} className="w-full border p-2 rounded" />
                    <input type="text" placeholder="サブカテゴリ" value={data.subcategory} onChange={e => setData('subcategory', e.target.value)} className="w-full border p-2 rounded" />
                    <input type="text" placeholder="スキル名" value={data.skill_name} onChange={e => setData('skill_name', e.target.value)} className="w-full border p-2 rounded" />
                    <input type="number" placeholder="表示順" value={data.display_order} onChange={e => setData('display_order', e.target.value)} className="w-full border p-2 rounded" />
                    <button disabled={processing} className="w-full bg-blue-600 text-white p-2 rounded">登録する</button>
                    <Link href={route('admin.skills.index')} className="block text-center text-gray-500">一覧に戻る</Link>
                </form>
            </div>
        </div>
    );
}