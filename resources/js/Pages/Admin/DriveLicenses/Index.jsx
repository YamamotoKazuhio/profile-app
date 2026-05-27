/**
 * 自動車等運転免許 (カテゴリ別アコーディオン版)
 * resources/js/Pages/Admin/DriveLicenses/Index.jsx
 */

import React, { useState, useRef, useMemo } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';

export default function Index({ masters = [], category }) {
    const fileInputRef = useRef(null);
    const [editingId, setEditingId] = useState(null);

    // ★ 開閉状態を管理するステート（初期状態は全て閉じる。開きたいカテゴリ名を配列に入れる）
    const [openCategories, setOpenCategories] = useState([]);

    const { data, setData, post, patch, reset } = useForm({
        category: '', 
        sub_category: '',
        name: '',
        display_order: 0,
    });

    // 既存データの名前リストを確実に取得（重複チェック用）
    const existingNames = useMemo(() => {
        return masters ? masters.map(m => m.name.trim().toLowerCase()) : [];
    }, [masters]);

    // ★ 免許データをカテゴリごとにグルーピング
    const groupedMasters = useMemo(() => {
        return masters.reduce((acc, current) => {
            const cat = current.category || '未分類';
            if (!acc[cat]) acc[cat] = [];
            acc[cat].push(current);
            return acc;
        }, {});
    }, [masters]);

    // ★ アコーディオンの開閉トグル処理
    const toggleCategory = (categoryName) => {
        setOpenCategories(prev =>
            prev.includes(categoryName)
                ? prev.filter(c => c !== categoryName)
                : [...prev, categoryName]
        );
    };

    const handleFormSubmit = () => {
        const inputName = data.name.trim().toLowerCase();
        const isDuplicate = !editingId && existingNames.includes(inputName);

        console.log("デバッグ: 名前=" + inputName + ", 重複=" + isDuplicate);

        if (isDuplicate) {
            if (!confirm('同じ名前の免許が既に存在します。本当に登録しますか？')) {
                console.log("ユーザーによるキャンセル");
                return;
            }
        }

        // 送信処理
        if (editingId) {
            patch(route('admin.drive-licenses.update', editingId), { 
                preserveScroll: true,
                onSuccess: () => { setEditingId(null); reset(); } 
            });
        } else {
            post(route('admin.drive-licenses.store'), { 
                preserveScroll: true,
                onSuccess: () => {
                    // 新規登録したカテゴリを自動で展開する親切設計
                    if (data.category && !openCategories.includes(data.category)) {
                        setOpenCategories(prev => [...prev, data.category]);
                    }
                    reset();
                } 
            });
        }
    };

    const handleImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const formData = new FormData();
        formData.append('file', file);
        router.post(route('admin.drive-licenses.import'), formData, {
            onSuccess: () => e.target.value = '',
        });
    };

    return (
        <div className="p-6">
            <Head title="運転免許管理" />
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">運転免許マスタ管理</h1>
                <Link href={route('admin.master.select')} className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 font-bold">
                    マスタ管理へ戻る
                </Link>
            </div>

            {/* フォームエリア: divでラップしセーフティボタンを維持 */}
            <div className="bg-white p-6 rounded shadow mb-6">
                <h2 className="text-lg font-bold mb-4">{editingId ? '免許情報の編集' : '新規免許の登録'}</h2>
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
                        <label className="block text-sm font-bold">免許名</label>
                        <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="border p-2 rounded w-full" />
                    </div>
                    <div className="w-20">
                        <label className="block text-sm font-bold">表示順</label>
                        <input type="number" value={data.display_order} onChange={e => setData('display_order', e.target.value)} className="border p-2 rounded w-full" />
                    </div>
                    
                    <button 
                        type="button" 
                        onClick={handleFormSubmit} 
                        className="bg-indigo-600 text-white px-6 py-2 rounded font-bold hover:bg-indigo-700"
                    >
                        {editingId ? '更新する' : '登録する'}
                    </button>
                    
                    {editingId && (
                        <button type="button" onClick={() => { setEditingId(null); reset(); }} className="text-gray-500 underline">キャンセル</button>
                    )}
                </div>
            </div>

            {/* 一括開閉ヘルパーコントロールエリア */}
            <div className="flex justify-end space-x-2 mb-3">
                <button onClick={() => setOpenCategories(Object.keys(groupedMasters))} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300">すべて展開</button>
                <button onClick={() => setOpenCategories([])} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300">すべて折りたたむ</button>
            </div>

            {/* ★ アコーディオン式リストエリア */}
            <div className="space-y-4">
                {Object.keys(groupedMasters).map((catName) => {
                    const isOpen = openCategories.includes(catName);
                    const list = groupedMasters[catName];

                    return (
                        <div key={catName} className="bg-white border rounded shadow-sm overflow-hidden">
                            {/* カテゴリヘッダー（クリックで開閉） */}
                            <button
                                type="button"
                                onClick={() => toggleCategory(catName)}
                                className="w-full flex justify-between items-center bg-gray-100 p-4 font-bold text-left hover:bg-gray-200 transition-colors"
                            >
                                <span className="text-gray-800">
                                    {catName} <span className="text-sm font-normal text-gray-500 ml-2">({list.length} 件の免許)</span>
                                </span>
                                <span className="text-gray-500">{isOpen ? '▲ 閉じる' : '▼ 展開'}</span>
                            </button>

                            {/* テーブルボディ（展開時のみ表示） */}
                            {isOpen && (
                                <div className="border-t overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="bg-gray-50 text-xs font-semibold text-gray-600 uppercase tracking-wider border-b">
                                                <th className="p-3 border-r w-1/4">サブカテゴリ</th>
                                                <th className="p-3 border-r">免許名</th>
                                                <th className="p-3 border-r text-center w-24">表示順</th>
                                                <th className="p-3 text-center w-32">操作</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {list.map((m) => (
                                                <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="p-3 border-r text-sm text-gray-700 font-medium">{m.sub_category}</td>
                                                    <td className="p-3 border-r text-sm text-gray-900">{m.name}</td>
                                                    <td className="p-3 border-r text-sm text-center text-gray-600">{m.display_order}</td>
                                                    <td className="p-3 text-sm text-center space-x-2">
                                                        <button 
                                                            onClick={() => { 
                                                                setEditingId(m.id); 
                                                                setData(m); 
                                                                window.scrollTo({ top: 0, behavior: 'smooth' });
                                                            }} 
                                                            className="text-blue-600 font-bold hover:underline"
                                                        >
                                                            編集
                                                        </button>
                                                        <button 
                                                            onClick={() => { if(confirm('削除しますか？')) router.delete(route('admin.drive-licenses.destroy', m.id)) }} 
                                                            className="text-red-600 font-bold hover:underline"
                                                        >
                                                            削除
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}