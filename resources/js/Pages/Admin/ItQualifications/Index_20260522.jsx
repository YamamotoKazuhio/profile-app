/**
 * IT資格マスタ管理
 * resources/js/Pages/Admin/ItQualifications/Index.jsx
 */

import React, { useState, useRef, useMemo } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';

export default function Index({ masters }) {
    const fileInputRef = useRef(null);
    const [editingId, setEditingId] = useState(null);

    const { data, setData, post, patch, reset } = useForm({
        category: '',
        sub_category: '',
        name: '',
        display_order: 0,
    });

    // 既存の資格名リスト（重複チェック用）
    const existingNames = useMemo(() => {
        return masters ? masters.map(m => m.name.trim().toLowerCase()) : [];
    }, [masters]);

    const handleFormSubmit = () => {
        const inputName = data.name.trim().toLowerCase();
        const isDuplicate = !editingId && existingNames.includes(inputName);

        // 重複登録時の確認ポップアップ
        if (isDuplicate) {
            if (!confirm('同じ名前の資格が既に存在します。本当に登録しますか？')) {
                return;
            }
        }

        if (editingId) {
            patch(route('admin.it-qualifications.update', editingId), { 
                preserveScroll: true,
                onSuccess: () => { setEditingId(null); reset(); } 
            });
        } else {
            post(route('admin.it-qualifications.store'), { 
                preserveScroll: true,
                onSuccess: () => reset() 
            });
        }
    };

    const handleImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const formData = new FormData();
        formData.append('file', file);
        router.post(route('admin.it-qualifications.import'), formData, {
            onSuccess: () => e.target.value = '',
        });
    };

    return (
        <div className="p-6">
            <Head title="IT資格マスタ管理" />

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">IT資格マスタ管理</h1>
                <Link href={route('admin.master.select')} className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 font-bold">
                    マスタ管理へ戻る
                </Link>
            </div>

            {/* フォームエリア */}
            <div className="bg-white p-6 rounded shadow mb-6">
                <h2 className="text-lg font-bold mb-4">{editingId ? '資格情報の編集' : '新規資格の登録'}</h2>
                <div className="flex gap-4 items-end">
                    <div className="flex-1">
                        <label className="block text-sm font-bold">カテゴリ</label>
                        <input type="text" value={data.category} onChange={e => setData('category', e.target.value)} className="border p-2 rounded w-full" />
                    </div>
                    <div className="flex-1">
                        <label className="block text-sm font-bold">サブカテゴリ</label>
                        <input type="text" value={data.sub_category} onChange={e => setData('sub_category', e.target.value)} className="border p-2 rounded w-full" />
                    </div>
                    <div className="flex-1">
                        <label className="block text-sm font-bold">資格名</label>
                        <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="border p-2 rounded w-full" />
                    </div>
                    <div className="w-20">
                        <label className="block text-sm font-bold">表示順</label>
                        <input type="number" value={data.display_order} onChange={e => setData('display_order', e.target.value)} className="border p-2 rounded w-full" />
                    </div>

                    <button type="button" onClick={handleFormSubmit} className="bg-indigo-600 text-white px-6 py-2 rounded font-bold hover:bg-indigo-700">
                        {editingId ? '更新する' : '登録する'}
                    </button>
                    
                    {editingId && (
                        <button type="button" onClick={() => { setEditingId(null); reset(); }} className="text-gray-500 underline">キャンセル</button>
                    )}
                </div>
            </div>

            {/* CSV操作エリア */}
            <div className="bg-white p-4 rounded shadow mb-6 flex gap-4 items-center">
                <h3 className="font-bold text-sm text-gray-600">CSV操作:</h3>
                <a href={route('admin.it-qualifications.export')} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">CSVエクスポート</a>
                <button onClick={() => fileInputRef.current.click()} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">CSVインポート</button>
                <input type="file" ref={fileInputRef} onChange={handleImport} className="hidden" accept=".csv" />
            </div>

            {/* 一覧テーブル */}
            <table className="w-full bg-white shadow rounded">
                <thead>
                    <tr className="bg-gray-200 text-left">
                        <th className="p-2 border">カテゴリ</th>
                        <th className="p-2 border">サブカテゴリ</th>
                        <th className="p-2 border">資格名</th>
                        <th className="p-2 border text-center">表示順</th>
                        <th className="p-2 border text-center">操作</th>
                    </tr>
                </thead>
                <tbody>
                    {masters.map(m => (
                        <tr key={m.id} className="border-t hover:bg-gray-50">
                            <td className="p-2 border">{m.category}</td>
                            <td className="p-2 border">{m.sub_category}</td>
                            <td className="p-2 border">{m.name}</td>
                            <td className="p-2 border text-center">{m.display_order}</td>
                            <td className="p-2 border text-center">
                                <button onClick={() => { setEditingId(m.id); setData(m); window.scrollTo(0, 0); }} className="text-blue-600 mr-4 font-bold">編集</button>
                                <button onClick={() => { if(confirm('削除しますか？')) router.delete(route('admin.it-qualifications.destroy', m.id)) }} className="text-red-600 font-bold">削除</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}