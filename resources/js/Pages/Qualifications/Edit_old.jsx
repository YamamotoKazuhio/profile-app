// resources/js/Pages/Qualifications/Edit.jsx

import React from 'react';
import { useForm, Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';

export default function Edit({ auth, existingQualifications }) {
    // 初期値：既存データがあれば使い、なければ空の行を1つ作る
    const initialQualifications = existingQualifications && existingQualifications.length > 0
        ? existingQualifications.map(q => ({
            name: q.name || '',
            date: q.acquisition_date || '',
            category: q.category || 'other'
        }))
        : [{ name: '', date: '', category: 'other' }];

    const { data, setData, post, processing, errors } = useForm({
        qualifications: initialQualifications,
    });

    const addField = () => {
        setData('qualifications', [
            ...data.qualifications,
            { name: '', date: '', category: 'other' }
        ]);
    };

    const removeField = (index) => {
        const newRows = [...data.qualifications];
        newRows.splice(index, 1);
        setData('qualifications', newRows);
    };

    const handleChange = (index, field, value) => {
        const newRows = [...data.qualifications];
        newRows[index][field] = value;
        setData('qualifications', newRows);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('qualifications.store'), {
            onSuccess: () => alert('資格情報を保存しました！'),
        });
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <Head title="資格・免許登録" />

            {/* ヘッダーエリア */}
            <div className="max-w-5xl mx-auto mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">資格・免許の登録</h1>
                    <p className="text-sm text-gray-600">保有している資格や免許を追加してください。</p>
                </div>
                <Link 
                    href={route('profile.index')} 
                    className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 transition shadow-sm"
                >
                    ← プロフィール画面に戻る
                </Link>
            </div>

            <div className="max-w-5xl mx-auto bg-white p-8 shadow rounded-lg">
                <form onSubmit={submit}>
                    <div className="space-y-4">
                        {data.qualifications.map((q, index) => (
                            <div key={index} className="flex gap-4 items-end border-b pb-6">
                                <div className="flex-1">
                                    <label className="block text-xs text-gray-500 mb-1">資格・免許名</label>
                                    <input
                                        type="text"
                                        placeholder="例：普通自動車第一種免許"
                                        value={q.name}
                                        onChange={(e) => handleChange(index, 'name', e.target.value)}
                                        className="w-full border-gray-300 rounded-md shadow-sm text-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    />
                                    {errors[`qualifications.${index}.name`] && (
                                        <div className="text-red-500 text-xs mt-1">{errors[`qualifications.${index}.name`]}</div>
                                    )}
                                </div>

                                <div className="w-48">
                                    <label className="block text-xs text-gray-500 mb-1">取得年月</label>
                                    <input
                                        type="month"
                                        value={q.date}
                                        onChange={(e) => handleChange(index, 'date', e.target.value)}
                                        className="w-full border-gray-300 rounded-md shadow-sm text-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    />
                                </div>

                                <div className="w-40">
                                    <label className="block text-xs text-gray-500 mb-1">カテゴリ</label>
                                    <select
                                        value={q.category}
                                        onChange={(e) => handleChange(index, 'category', e.target.value)}
                                        className="w-full border-gray-300 rounded-md shadow-sm text-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    >
                                        <option value="driving">運転免許</option>
                                        <option value="it">IT関連</option>
                                        <option value="other">その他</option>
                                    </select>
                                </div>

                                <button 
                                    type="button" 
                                    onClick={() => removeField(index)}
                                    className="mb-2 text-red-500 hover:text-red-700 font-bold px-2"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex justify-between items-center border-t pt-6">
                        <button 
                            type="button" 
                            onClick={addField}
                            className="bg-gray-800 text-white px-4 py-2 rounded shadow hover:bg-gray-700 transition text-sm"
                        >
                            ＋ 項目を追加
                        </button>

                        <button 
                            type="submit" 
                            disabled={processing}
                            className="bg-indigo-600 text-white px-10 py-3 rounded-md font-bold hover:bg-indigo-700 shadow-md transition"
                        >
                            {processing ? '保存中...' : '資格を一括保存する'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
