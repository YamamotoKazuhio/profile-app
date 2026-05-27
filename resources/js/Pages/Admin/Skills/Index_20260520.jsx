/**
 * ITスキルマスタ管理のインデックスページ
 */

import React, { useRef, useMemo } from 'react';
import { Head, useForm, Link, router } from '@inertiajs/react';

export default function Index({ skills = [] }) {
    const fileInput = useRef(null);

    // 重複チェック用（大文字小文字を無視）
    const existingSkillNames = useMemo(() => skills.map(s => s.skill_name?.toLowerCase()), [skills]);

    const { data, setData, post, processing, reset } = useForm({
        category: '',
        subcategory: '',
        skill_name: '',
        display_order: 0,
    });

    const isDuplicate = useMemo(() => {
        if (!data.skill_name) return false;
        return existingSkillNames.includes(data.skill_name.toLowerCase());
    }, [data.skill_name, existingSkillNames]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isDuplicate) return;

        post(route('admin.skills.store'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const handleDelete = (id) => {
        if (confirm('本当に削除しますか？')) {
            router.delete(route('admin.skills.destroy', id), {
                preserveState: false, // 必須：古いステートを破棄
                preserveScroll: false,
                onSuccess: () => {
                    // 成功したら、念のためページ全体を強制再読み込みする
                    window.location.reload(); 
                },
            });
        }
    };

    const handleImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        router.post(route('admin.skills.import'), { file: file }, {
            forceFormData: true,
            onSuccess: () => e.target.value = '',
        });
    };

    return (
        <div className="p-6">
            <Head title="スキルマスタ管理" />
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">ITスキルマスタ管理</h1>
                <div className="space-x-2">
                    <a href={route('admin.skills.export')} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">CSVエクスポート</a>
                    <button onClick={() => fileInput.current.click()} className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700">CSVインポート</button>
                    <input type="file" ref={fileInput} onChange={handleImport} className="hidden" accept=".csv" />
                    <Link href={route('admin.dashboard')} className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700">戻る</Link>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="mb-8 p-4 bg-white shadow rounded-lg border">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <input type="text" placeholder="カテゴリ" value={data.category} onChange={e => setData('category', e.target.value)} className="border p-2 rounded" required />
                    <input type="text" placeholder="サブカテゴリ" value={data.subcategory} onChange={e => setData('subcategory', e.target.value)} className="border p-2 rounded" required />
                    <input type="text" placeholder="スキル名" value={data.skill_name} onChange={e => setData('skill_name', e.target.value)} className="border p-2 rounded" required />
                    <input type="number" placeholder="表示順" value={data.display_order} onChange={e => setData('display_order', e.target.value)} className="border p-2 rounded" required />
                    <button type="submit" disabled={processing || isDuplicate} className="col-span-2 md:col-span-4 p-2 bg-blue-600 text-white rounded disabled:bg-gray-400">
                        {processing ? '処理中...' : (isDuplicate ? '登録済み' : '登録')}
                    </button>
                </div>
            </form>

            <div className="bg-white shadow rounded-lg overflow-hidden border">
                <table className="w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-4">ID</th><th className="p-4">カテゴリ</th><th className="p-4">サブカテゴリ</th><th className="p-4">スキル名</th><th className="p-4">表示順</th><th className="p-4">操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        {skills.map((skill) => (
                            <tr key={skill.id} className="border-t text-center">
                                <td className="p-4">{skill.id}</td>
                                <td className="p-4">{skill.category}</td>
                                <td className="p-4">{skill.subcategory}</td>
                                <td className="p-4">{skill.skill_name}</td>
                                <td className="p-4">{skill.display_order}</td>
                                <td className="p-4">
                                    <button 
                                        onClick={() => handleDelete(skill.id)} 
                                        className="text-red-600 hover:underline font-bold"
                                    >
                                        削除
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}