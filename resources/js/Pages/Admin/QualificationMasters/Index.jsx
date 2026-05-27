/**
 * インデックス画面 (最終完全版)
 * resources/js/Pages/Admin/QualificationMasters/Index.jsx
 */

import React, { useState, useRef } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';

export default function Index({ masters, category }) {
    console.log("取得したデータ:", masters);
    const fileInputRef = useRef(null); // ファイル入力用ref

    const { data, setData, post, patch, delete: destroy, reset } = useForm({
        category: category,
        sub_category: '',
        name: '',
        display_order: 0,
    });
    const [editingId, setEditingId] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        if (editingId) {
            patch(route('admin.qualification-masters.update', editingId), { 
                onSuccess: () => { setEditingId(null); reset(); } 
            });
        } else {
            post(route('admin.qualification-masters.store'), { onSuccess: () => reset() });
        }
    };

    // インポート実行処理
    const handleImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const formData = new FormData();
        formData.append('file', file);
        formData.append('category', category);

        router.post(route('admin.qualification-masters.import'), formData, {
            forceFormData: true,
            preserveScroll: false,
            onSuccess: () => { alert('インポート完了'); window.location.reload(); },
            onError: (err) => alert('インポート失敗: ' + (err.file || 'エラーが発生しました'))
        });
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <Head title="自動車免許 マスタ管理-Laravel" />
            <h1 className="text-2xl font-bold mb-6">{category} マスタ管理</h1>
            {/* 操作パネル：ボタン形式 */}
            <div className="flex gap-4 mb-6 bg-white p-4 rounded shadow">
                <a href={route('admin.qualification-masters.export', { category })} 
                   className="bg-green-600 text-white px-4 py-2 rounded">CSVエクスポート</a>
                
                {/* 隠しinputと連携する「インポートボタン」 */}
                <button onClick={() => fileInputRef.current.click()} 
                        className="bg-blue-600 text-white px-4 py-2 rounded">
                    CSVインポート
                </button>
                <input type="file" ref={fileInputRef} onChange={handleImport} className="hidden" />
            </div>

            {/* 一覧テーブル */}
            <table className="w-full bg-white shadow rounded">
                <thead><tr className="bg-gray-200">
                    <th className="p-2 border">カテゴリ</th>
                    <th className="p-2 border">サブカテゴリ</th>
                    <th className="p-2 border">免許名</th>
                    <th className="p-2 border">操作</th>
                </tr></thead>
                <tbody>
                    {masters.map(m => (
                        <tr key={m.id} className="border-t">
                            <td className="p-2 border">{m.category}</td>
                            <td className="p-2 border">{m.sub_category}</td>
                            <td className="p-2 border">{m.name}</td>
                            <td className="p-2 border text-center">
                                <button onClick={() => { setEditingId(m.id); setData(m); }} className="text-blue-600 mr-2">編集</button>
                                <button onClick={() => { if(confirm('削除しますか？')) destroy(route('admin.qualification-masters.destroy', m.id)) }} className="text-red-600">削除</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}