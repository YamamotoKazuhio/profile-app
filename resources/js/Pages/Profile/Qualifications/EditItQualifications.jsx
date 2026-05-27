/**
 * IT資格の編集ページ
 * 
 * ユーザーが自分のIT資格を選択・保存できるようにする
 * 資格はカテゴリごとに表示し、複数選択可能なUIにする
 * resources/js/Pages/Profile/Qualifications/EditItQualifications.jsx
 */

import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function EditItQualifications({ masters, userQualifications, target_user_id }) {
    // 1. useForm に target_user_id を含める
    const { data, setData, post, processing } = useForm({
        target_user_id: target_user_id,
        qualification_ids: userQualifications
    });

    const [openCategories, setOpenCategories] = useState(Object.keys(masters));

    const toggleCategory = (cat) => {
        setOpenCategories(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
    };

    const toggleQualification = (id) => {
        const ids = data.qualification_ids;
        setData('qualification_ids', ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id]);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('profile.it-qualifications.update'));
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <Head title="IT資格の編集" />
            <h1 className="text-2xl font-bold mb-6">IT資格の選択</h1>

            {Object.entries(masters).map(([category, quals]) => (
                <div key={category} className="mb-4 bg-white shadow rounded-lg overflow-hidden">
                    <button 
                        type="button"
                        onClick={() => toggleCategory(category)}
                        className="w-full p-4 text-left font-bold bg-gray-50 hover:bg-gray-100 flex justify-between"
                    >
                        {category} <span>{openCategories.includes(category) ? '▲' : '▼'}</span>
                    </button>
                    {openCategories.includes(category) && (
                        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-2">
                            {quals.map(q => (
                                <label key={q.id} className="flex items-center p-2 hover:bg-indigo-50 rounded cursor-pointer">
                                    <input 
                                        type="checkbox" 
                                        checked={data.qualification_ids.includes(q.id)}
                                        onChange={() => toggleQualification(q.id)}
                                        className="mr-3"
                                    />
                                    {q.name}
                                </label>
                            ))}
                        </div>
                    )}
                </div>
            ))}

            <div className="flex gap-4 mt-8">
                {/* 戻るボタンに対象ユーザーIDを付与 */}
                <Link 
                    href={route('profile.qualifications.select', { user_id: target_user_id })} 
                    className="px-6 py-2 bg-gray-200 rounded"
                >
                    戻る
                </Link>
                <button 
                    onClick={submit}
                    disabled={processing}
                    className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
                >
                    {processing ? '保存中...' : '保存する'}
                </button>
            </div>
        </div>
    );
}