/**
 * 運転免許の編集ページ
 * 
 * ユーザーが自分の運転免許を選択・保存できるようにする
 * 免許はカテゴリごとに表示し、複数選択可能なUIにする
 * resources/js/Pages/Profile/Qualifications/EditDriveLicenses.jsx
 */

import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function EditDriveLicenses({ masters, userLicenses, target_user_id }) {
    // 1. useForm の中に target_user_id を含める
    const { data, setData, post, processing } = useForm({
        target_user_id: target_user_id,
        license_ids: userLicenses
    });

    const toggleLicense = (id) => {
        const currentIds = data.license_ids;
        const newIds = currentIds.includes(id) 
            ? currentIds.filter(i => i !== id) 
            : [...currentIds, id];
        setData('license_ids', newIds);
    };

    const submit = (e) => {
        e.preventDefault();
        // 2. data の中身（target_user_id）が自動的に送信されます
        post(route('profile.drive-licenses.update'));
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <Head title="運転免許の編集" />
            <h1 className="text-2xl font-bold mb-6">自動車等運転免許の選択</h1>

            {Object.entries(masters).map(([category, licenses]) => (
                <div key={category} className="mb-6 bg-white p-4 shadow rounded-lg">
                    <h2 className="font-bold text-lg mb-3 border-b pb-2">{category}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {licenses.map(l => (
                            <label key={l.id} className={`flex items-center p-3 border rounded cursor-pointer ${data.license_ids.includes(l.id) ? 'bg-indigo-50 border-indigo-500' : 'hover:bg-gray-50'}`}>
                                <input 
                                    type="checkbox" 
                                    checked={data.license_ids.includes(l.id)}
                                    onChange={() => toggleLicense(l.id)}
                                    className="mr-2"
                                />
                                {l.name}
                            </label>
                        ))}
                    </div>
                </div>
            ))}

            <div className="flex gap-4 mt-8">
                {/* 戻るボタンも user_id を維持 */}
                <Link 
                    href={route('profile.qualifications.select', { user_id: target_user_id })} 
                    className="px-6 py-2 text-gray-600 bg-gray-100 rounded"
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