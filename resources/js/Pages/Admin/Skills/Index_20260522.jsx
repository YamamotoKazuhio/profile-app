/**
 * ITスキルマスタ管理のインデックスページ
 */

import React, { useState, useRef, useMemo } from 'react';
import { Head, useForm, Link, router } from '@inertiajs/react';

export default function Index({ skills = [] }) {
    const fileInputRef = useRef(null);
    const [editingId, setEditingId] = useState(null);

    const { data, setData, post, patch, processing, reset } = useForm({
        category: '',
        subcategory: '',
        skill_name: '',
        display_order: 0,
    });

    // 既存のスキル名リスト
    const existingSkillNames = useMemo(() => skills.map(s => s.skill_name?.toLowerCase()), [skills]);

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
                onSuccess: () => reset(),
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

            {/* フォームエリア: DriveLicensesと同様のデザインに調整 */}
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

            {/* テーブルエリア */}
            <table className="w-full bg-white shadow rounded">
                <thead>
                    <tr className="bg-gray-200 text-left">
                        <th className="p-2 border">ID</th>
                        <th className="p-2 border">カテゴリ</th>
                        <th className="p-2 border">サブカテゴリ</th>
                        <th className="p-2 border">スキル名</th>
                        <th className="p-2 border text-center">表示順</th>
                        <th className="p-2 border text-center">操作</th>
                    </tr>
                </thead>
                <tbody>
                    {skills.map((skill) => (
                        <tr key={skill.id} className="border-t hover:bg-gray-50">
                            <td className="p-2 border">{skill.id}</td>
                            <td className="p-2 border">{skill.category}</td>
                            <td className="p-2 border">{skill.subcategory}</td>
                            <td className="p-2 border">{skill.skill_name}</td>
                            <td className="p-2 border text-center">{skill.display_order}</td>
                            <td className="p-2 border text-center">
                                <button onClick={() => { setEditingId(skill.id); setData(skill); }} className="text-blue-600 mr-4 font-bold">編集</button>
                                <button onClick={() => { if(confirm('削除しますか？')) router.delete(route('admin.skills.destroy', skill.id)) }} className="text-red-600 font-bold">削除</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}