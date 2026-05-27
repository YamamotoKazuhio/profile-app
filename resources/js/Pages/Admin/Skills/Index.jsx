/**
 * ITスキルマスタ管理のインデックスページ（カテゴリ別アコーディオン版）
 */

import React, { useState, useRef, useMemo } from 'react';
import { Head, useForm, Link, router } from '@inertiajs/react';

export default function Index({ skills = [] }) {
    const fileInputRef = useRef(null);
    const [editingId, setEditingId] = useState(null);

    // ★ 開閉状態を管理するステート（初期状態は全て閉じる。開きたいカテゴリ名を配列に入れる）
    const [openCategories, setOpenCategories] = useState([]);

    const { data, setData, post, patch, processing, reset } = useForm({
        category: '',
        subcategory: '',
        skill_name: '',
        display_order: 0,
    });

    // 既存のスキル名リスト
    const existingSkillNames = useMemo(() => skills.map(s => s.skill_name?.toLowerCase()), [skills]);

    // ★ スキルデータをカテゴリごとにグルーピング
    const groupedSkills = useMemo(() => {
        return skills.reduce((acc, skill) => {
            const cat = skill.category || '未分類';
            if (!acc[cat]) acc[cat] = [];
            acc[cat].push(skill);
            return acc;
        }, {});
    }, [skills]);

    // ★ アコーディオンの開閉トグル処理
    const toggleCategory = (category) => {
        setOpenCategories(prev =>
            prev.includes(category)
                ? prev.filter(c => c !== category)
                : [...prev, category]
        );
    };

    const handleFormSubmit = () => {
        const inputName = data.skill_name.trim().toLowerCase();
        const isDuplicate = !editingId && existingSkillNames.includes(inputName);

        if (isDuplicate) {
            if (!confirm('同じ名前のスキルが既に存在します。本当に登録しますか？')) return;
        }

        if (editingId) {
            patch(route('admin.skills.update', editingId), {
                preserveScroll: true,
                onSuccess: () => { setEditingId(null); reset(); },
            });
        } else {
            post(route('admin.skills.store'), {
                preserveScroll: true,
                onSuccess: () => {
                    // 新規登録したカテゴリを自動で開く親切設計
                    if (data.category && !openCategories.includes(data.category)) {
                        setOpenCategories(prev => [...prev, data.category]);
                    }
                    reset();
                },
            });
        }
    };

    const handleImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const formData = new FormData();
        formData.append('file', file);
        router.post(route('admin.skills.import'), formData, {
            onSuccess: () => e.target.value = '',
        });
    };

    return (
        <div className="p-6">
            <Head title="ITスキルマスタ管理" />
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">ITスキルマスタ管理</h1>
                <div className="space-x-2">
                    <a href={route('admin.skills.export')} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">CSVエクスポート</a>
                    <button onClick={() => fileInputRef.current.click()} className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700">CSVインポート</button>
                    <input type="file" ref={fileInputRef} onChange={handleImport} className="hidden" accept=".csv" />
                    <Link href={route('admin.master.select')} className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 font-bold">戻る</Link>
                </div>
            </div>

            {/* フォームエリア */}
            <div className="bg-white p-6 rounded shadow mb-6">
                <h2 className="text-lg font-bold mb-4">{editingId ? 'スキル情報の編集' : '新規スキルの登録'}</h2>
                <div className="flex gap-4 items-end">
                    <div className="flex-1">
                        <label className="block text-sm font-bold">カテゴリ</label>
                        <input type="text" value={data.category} onChange={e => setData('category', e.target.value)} className="border p-2 rounded w-full" />
                    </div>
                    <div className="flex-1">
                        <label className="block text-sm font-bold">サブカテゴリ</label>
                        <input type="text" value={data.subcategory} onChange={e => setData('subcategory', e.target.value)} className="border p-2 rounded w-full" />
                    </div>
                    <div className="flex-1">
                        <label className="block text-sm font-bold">スキル名</label>
                        <input type="text" value={data.skill_name} onChange={e => setData('skill_name', e.target.value)} className="border p-2 rounded w-full" />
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

            {/* 一括開閉用ヘルパーボタン（利便性向上のため設置） */}
            <div className="flex justify-end space-x-2 mb-3">
                <button onClick={() => setOpenCategories(Object.keys(groupedSkills))} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300">すべて展開</button>
                <button onClick={() => setOpenCategories([])} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300">すべて折りたたむ</button>
            </div>

            {/* ★ アコーディオン式リストエリア */}
            <div className="space-y-4">
                {Object.keys(groupedSkills).map((category) => {
                    const isOpen = openCategories.includes(category);
                    const list = groupedSkills[category];

                    return (
                        <div key={category} className="bg-white border rounded shadow-sm overflow-hidden">
                            {/* カテゴリヘッダー（クリックで開閉） */}
                            <button
                                type="button"
                                onClick={() => toggleCategory(category)}
                                className="w-full flex justify-between items-center bg-gray-100 p-4 font-bold text-left hover:bg-gray-200 transition-colors"
                            >
                                <span className="text-gray-800">
                                    {category} <span className="text-sm font-normal text-gray-500 ml-2">({list.length} 件のスキル)</span>
                                </span>
                                <span className="text-gray-500">{isOpen ? '▲ 閉じる' : '▼ 展開'}</span>
                            </button>

                            {/* テーブルボディ（開いているときだけ表示） */}
                            {isOpen && (
                                <div className="border-t overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border-b">
                                                <th className="p-3 border-r w-16">ID</th>
                                                <th className="p-3 border-r w-1/4">サブカテゴリ</th>
                                                <th className="p-3 border-r">スキル名</th>
                                                <th className="p-3 border-r text-center w-24">表示順</th>
                                                <th className="p-3 text-center w-32">操作</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {list.map((skill) => (
                                                <tr key={skill.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="p-3 border-r text-sm text-gray-500">{skill.id}</td>
                                                    <td className="p-3 border-r text-sm text-gray-700 font-medium">{skill.subcategory}</td>
                                                    <td className="p-3 border-r text-sm text-gray-900">{skill.skill_name}</td>
                                                    <td className="p-3 border-r text-sm text-center text-gray-600">{skill.display_order}</td>
                                                    <td className="p-3 text-sm text-center space-x-2">
                                                        <button 
                                                            onClick={() => { 
                                                                setEditingId(skill.id); 
                                                                setData(skill); 
                                                                // 編集時はスクロールが上に戻るので見やすい
                                                                window.scrollTo({ top: 0, behavior: 'smooth' });
                                                            }} 
                                                            className="text-blue-600 font-bold hover:underline"
                                                        >
                                                            編集
                                                        </button>
                                                        <button 
                                                            onClick={() => { if(confirm('削除しますか？')) router.delete(route('admin.skills.destroy', skill.id)) }} 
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