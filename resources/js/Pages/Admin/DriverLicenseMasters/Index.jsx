import React, { useState, useRef } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';

export default function Index({ masters = [] }) {
    const fileInputRef = useRef(null);

    const { data, setData, post, patch, delete: destroy, reset } = useForm({
        category: '運転免許',
        sub_category: '',
        name: '',
        display_order: 0,
    });
    const [editingId, setEditingId] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        if (editingId) {
            patch(route('admin.drive-licenses.update', editingId), { 
                onSuccess: () => { setEditingId(null); reset(); } 
            });
        } else {
            post(route('admin.drive-licenses.store'), { onSuccess: () => reset() });
        }
    };

    const handleImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const formData = new FormData();
        formData.append('file', file);
        router.post(route('admin.drive-licenses.import'), formData);
    };

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <Head title="運転免許マスタ管理" />
            <div className="flex justify-between mb-6">
                <h1 className="text-2xl font-bold">運転免許マスタ管理</h1>
                <Link href={route('admin.master.select')} className="text-blue-600">← カテゴリ選択に戻る</Link>
            </div>

            <div className="flex gap-4 mb-6">
                {/* ルート名をadmin.drive-licenses.exportに変更 */}
                <a href={route('admin.drive-licenses.export')} className="bg-green-600 text-white px-4 py-2 rounded">CSVエクスポート</a>
                <button onClick={() => fileInputRef.current.click()} className="bg-blue-600 text-white px-4 py-2 rounded">CSVインポート</button>
                <input type="file" ref={fileInputRef} onChange={handleImport} className="hidden" />
            </div>

            <form onSubmit={submit} className="bg-white p-4 rounded shadow mb-6 flex gap-2">
                <input type="text" placeholder="サブカテゴリ" value={data.sub_category} onChange={e => setData('sub_category', e.target.value)} className="border p-2 rounded" />
                <input type="text" placeholder="免許名" value={data.name} onChange={e => setData('name', e.target.value)} className="border p-2 rounded flex-1" />
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">{editingId ? '更新' : '登録'}</button>
            </form>

            <table className="w-full bg-white shadow rounded">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="p-2 border">サブカテゴリ</th>
                        <th className="p-2 border">免許名</th>
                        <th className="p-2 border">操作</th>
                    </tr>
                </thead>
                <tbody>
                    {masters.map(m => (
                        <tr key={m.id} className="border-t">
                            <td className="p-2 border">{m.sub_category}</td>
                            <td className="p-2 border">{m.name}</td>
                            <td className="p-2 border text-center">
                                <button onClick={() => { setEditingId(m.id); setData(m); }} className="text-blue-600 mr-2">編集</button>
                                {/* destroyのルート名も修正 */}
                                <button onClick={() => { if(confirm('削除しますか？')) destroy(route('admin.drive-licenses.destroy', m.id)) }} className="text-red-600">削除</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}