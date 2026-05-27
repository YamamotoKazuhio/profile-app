/**
 * その他の資格・免許マスタ
 * resources/js/Pages/Admin/OtherQualifications/Index.jsx
 */

import React, { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';

export default function Index({ qualifications = [] }) {
    // フォームの状態管理
    const { data, setData, post, patch, delete: destroy, processing, reset } = useForm({
        name: '',
        acquired_date: '',
    });

    // CSV用フォームは別途状態管理するか、useFormを工夫する
    const [importFile, setImportFile] = useState(null);
    const [editingId, setEditingId] = useState(null);

    // CSVインポート処理
    const handleImport = (e) => {
        e.preventDefault();
        if (!importFile) return;

        const formData = new FormData();
        formData.append('file', importFile);

        // 【ここを修正】関数内での import を削除し、先ほど import した router を使う
        router.post(route('admin.other-qualifications.import'), formData, {
            forceFormData: true,
            onSuccess: () => {
                setImportFile(null);
                alert('インポートが完了しました');
                window.location.reload();
            },
            onError: (errors) => {
                console.error("サーバーからのエラー:", errors);
                alert('インポートに失敗しました。');
            }
        });
    };



    // 登録・更新処理
    const submit = (e) => {
        e.preventDefault();
        if (editingId) {
            patch(route('admin.other-qualifications.update', editingId), {
                onSuccess: () => { reset(); setEditingId(null); }
            });
        } else {
            post(route('admin.other-qualifications.store'), {
                onSuccess: () => reset()
            });
        }
    };

    const edit = (q) => {
        setEditingId(q.id);
        setData({ name: q.name, acquired_date: q.acquired_date || '' });
    };

    const remove = (id) => {
        if (confirm('本当に削除しますか？')) {
            destroy(route('admin.other-qualifications.destroy', id));
        }
    };

    //console.log("受け取った資格データ:", qualifications);
    
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <Head title="その他の資格管理" />
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm">
                    <h1 className="text-2xl font-bold">その他の資格・免許管理</h1>
                    <Link 
                        href={route('admin.master.select')} 
                            className="bg-gray-500 text-white px-4 py-2 rounded"
                        >
                            マスタ管理へ戻る
                        </Link>
                </div>

                {/* CSV操作エリア (追加部分) */}
                <div className="bg-white p-6 shadow rounded-xl mb-6 flex items-center gap-4">
                    <h3 className="font-bold">CSV操作:</h3>
                    <a href={route('admin.other-qualifications.export')} className="bg-green-600 text-white px-4 py-2 rounded text-sm">CSVエクスポート</a>
                    <form onSubmit={handleImport} className="flex items-center gap-2 border-l pl-4">
                        <input type="file" onChange={e => setImportFile(e.target.files[0])} className="text-sm" accept=".csv" />
                        <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded text-sm">CSVインポート</button>
                    </form>
                </div>

                {/* 登録・編集フォーム */}
                <div className="bg-white p-6 shadow rounded-xl mb-6">
                    <form onSubmit={submit} className="flex gap-4">
                        <input value={data.name} onChange={e => setData('name', e.target.value)} placeholder="資格名" className="border p-2 rounded flex-1" required />
                        <input type="date" value={data.acquired_date} onChange={e => setData('acquired_date', e.target.value)} className="border p-2 rounded" />
                        <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded" disabled={processing}>{editingId ? '更新' : '登録'}</button>
                    </form>
                </div>

                {/* 一覧テーブル */}
                <div className="bg-white shadow rounded-xl overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-4">資格名</th>
                                <th className="p-4">取得日</th>
                                <th className="p-4">操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            {qualifications.map(q => (
                                <tr key={q.id} className="border-t">
                                    <td className="p-4">{q.name}</td>
                                    <td className="p-4">{q.acquired_date}</td>
                                    <td className="p-4 flex gap-2">
                                        <button onClick={() => edit(q)} className="text-blue-600">編集</button>
                                        <button onClick={() => remove(q.id)} className="text-red-600">削除</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}