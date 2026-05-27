/**
 * その他資格の編集ページ
 * 
 * ユーザーが自分のその他資格を選択・保存できるようにする
 * 資格はカテゴリごとに表示し、複数選択可能なUIにする
 * resources/js/Pages/Profile/Qualifications/EditOtherQualifications.jsx
 */

import React, { useState, useMemo } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function EditOtherQualifications({ masters, userQualifications, target_user_id }) {
    const { data, setData, post, processing } = useForm({
        target_user_id: target_user_id,
        qualification_ids: userQualifications
    });

    // 新規追加用のフォーム
    const addForm = useForm({
        name: '',
        category: Object.keys(masters)[0] || 'その他'
    });

    const [openCategories, setOpenCategories] = useState(Object.keys(masters));
    const [warning, setWarning] = useState('');

    // 全マスタデータのフラットなリスト（類似チェック用）
    const allMasterNames = useMemo(() => {
        return Object.values(masters).flat().map(q => q.name);
    }, [masters]);

    // 類似語チェックロジック
    const checkSimilarity = (input) => {
        addForm.setData('name', input);
        if (!input) {
            setWarning('');
            return;
        }

        // 比較用に正規化（全角英数を半角に、スペース削除など）
        const normalize = (str) => str.replace(/[Ａ-Ｚａ-ｚ０-９]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0xFEE0)).replace(/\s+/g, '');
        const normalizedInput = normalize(input);

        const similar = allMasterNames.find(name => {
            const normalizedName = normalize(name);
            // 部分一致または正規化後の一致をチェック
            return normalizedName.includes(normalizedInput) || normalizedInput.includes(normalizedName);
        });

        if (similar) {
            setWarning(`類似した資格「${similar}」が既に存在します。重複登録にご注意ください。`);
        } else {
            setWarning('');
        }
    };

    const handleAddNew = (e) => {
        e.preventDefault();
        addForm.post(route('admin.other-qualifications.store'), { // もしくは作成した addMaster ルート
            onSuccess: () => {
                addForm.reset('name');
                setWarning('');
            }
        });
    };

    const toggleQualification = (id) => {
        const ids = data.qualification_ids;
        setData('qualification_ids', ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id]);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('profile.other-qualifications.update'));
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <Head title="その他資格の編集" />
            
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">その他資格・免許の選択</h1>
            </div>

            {/* 新規登録セクション */}
            <div className="mb-8 bg-indigo-50 p-6 rounded-xl border border-indigo-100">
                <h2 className="text-sm font-bold text-indigo-800 mb-4 flex items-center gap-2">
                    <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded">新規</span>
                    選択肢にない資格を追加する
                </h2>
                <form onSubmit={handleAddNew} className="flex flex-col md:flex-row gap-3">
                    <div className="flex-1">
                        <input 
                            type="text" 
                            placeholder="資格名を入力 (例: 簿記検定2級)"
                            className="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500"
                            value={addForm.data.name}
                            onChange={(e) => checkSimilarity(e.target.value)}
                        />
                        {warning && <p className="text-amber-600 text-xs font-bold mt-1">⚠️ {warning}</p>}
                    </div>
                    <select 
                        className="rounded-md border-gray-300 shadow-sm"
                        value={addForm.data.category}
                        onChange={e => addForm.setData('category', e.target.value)}
                    >
                        {Object.keys(masters).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        <option value="その他">その他</option>
                    </select>
                    <button 
                        type="submit" 
                        disabled={addForm.processing || !addForm.data.name}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-md font-bold hover:bg-indigo-700 disabled:bg-gray-400"
                    >
                        マスタに追加
                    </button>
                </form>
            </div>

            <hr className="mb-8" />

            {/* 既存の資格リスト */}
            {Object.entries(masters).map(([category, quals]) => (
                <div key={category} className="mb-4 bg-white shadow rounded-lg overflow-hidden border border-gray-200">
                    <button 
                        type="button"
                        onClick={() => setOpenCategories(prev => prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category])}
                        className="w-full p-4 text-left font-bold bg-gray-50 hover:bg-gray-100 flex justify-between items-center"
                    >
                        <span>{category} <span className="text-gray-400 text-sm ml-2 font-normal">({quals.length}件)</span></span>
                        <span className="text-gray-400">{openCategories.includes(category) ? '▲' : '▼'}</span>
                    </button>
                    {openCategories.includes(category) && (
                        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-2 bg-white">
                            {quals.map(q => (
                                <label key={q.id} className={`flex items-center p-3 rounded-lg border-2 transition cursor-pointer ${data.qualification_ids.includes(q.id) ? 'border-indigo-500 bg-indigo-50' : 'border-transparent hover:bg-gray-50'}`}>
                                    <input 
                                        type="checkbox" 
                                        checked={data.qualification_ids.includes(q.id)}
                                        onChange={() => toggleQualification(q.id)}
                                        className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 mr-3"
                                    />
                                    <span className="text-sm font-medium text-gray-700">{q.name}</span>
                                </label>
                            ))}
                        </div>
                    )}
                </div>
            ))}

            <div className="flex gap-4 mt-8 sticky bottom-4 bg-white p-4 shadow-lg rounded-xl border border-gray-200">
                <Link 
                    href={route('profile.qualifications.select', { user_id: target_user_id })} 
                    className="px-8 py-3 bg-gray-100 text-gray-600 rounded-lg font-bold hover:bg-gray-200"
                >
                    戻る
                </Link>
                <button 
                    onClick={submit}
                    disabled={processing}
                    className="flex-1 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 shadow-md transition"
                >
                    {processing ? '保存中...' : 'この内容でプロフィールを更新する'}
                </button>
            </div>
        </div>
    );
}