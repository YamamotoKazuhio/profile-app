/**
 * ITスキルマスタ管理のインデックスページ
 * resources/js/Pages/Admin/Skills/Index.jsx
 */

import React, { useRef } from 'react';
import { Head, useForm, Link, router } from '@inertiajs/react';

export default function Index({ skills = [] }) {
    const fileInput = useRef(null);
    
    // フォームの初期化
    const { data, setData, post, processing, reset } = useForm({
        category: '',
        subcategory: '',
        skill_name: '',
        display_order: 0,
    });

    // 登録処理
    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.skills.store'), { 
            onSuccess: () => reset() 
        });
    };

    // インポート処理
    const handleImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // 💡 useForm の post ではなく、独立した router.post を使う
        router.post(route('admin.skills.import'), {
            file: file, // 👈 これで確実にファイルだけが送られます
        }, {
            forceFormData: true,
            onSuccess: () => e.target.value = '',
        });
    };

    return (
        <div className="p-6">
            <Head title="スキルマスタ管理" />
            
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">ITスキルマスタ管理</h1>
                
                {/* 管理者用操作ボタン */}
                <div className="space-x-2">
                    <a href={route('admin.skills.export')} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
                        CSVエクスポート
                    </a>
                    
                    <input 
                        type="file" 
                        ref={fileInput} 
                        onChange={handleImport} 
                        className="hidden" 
                        accept=".csv" 
                    />
                    <button 
                        onClick={() => fileInput.current.click()} 
                        className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition"
                    >
                        CSVインポート
                    </button>
                    
                    <Link 
                        href={route('admin.dashboard')} 
                        className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
                    >
                        メニューへ戻る
                    </Link>
                </div>
            </div>

            {/* 登録フォーム */}
            <form onSubmit={handleSubmit} className="mb-8 p-4 bg-white shadow rounded-lg border border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <input type="text" placeholder="カテゴリ" value={data.category} onChange={e => setData('category', e.target.value)} className="border p-2 rounded" required />
                    <input type="text" placeholder="サブカテゴリ" value={data.subcategory} onChange={e => setData('subcategory', e.target.value)} className="border p-2 rounded" required />
                    <input type="text" placeholder="スキル名" value={data.skill_name} onChange={e => setData('skill_name', e.target.value)} className="border p-2 rounded" required />
                    <input type="number" placeholder="表示順" value={data.display_order} onChange={e => setData('display_order', e.target.value)} className="border p-2 rounded" required />
                    <button type="submit" disabled={processing} className="col-span-2 md:col-span-4 bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">
                        登録
                    </button>
                </div>
            </form>

            {/* 一覧テーブル */}
            <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-200">
                <table className="w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-4">ID</th>
                            <th className="p-4">カテゴリ</th>
                            <th className="p-4">サブカテゴリ</th>
                            <th className="p-4">スキル名</th>
                            <th className="p-4">表示順</th>
                            <th className="p-4 text-center">操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        {skills.length > 0 ? skills.map(skill => (
                            <tr key={skill.id} className="border-t hover:bg-gray-50">
                                <td className="p-4">{skill.id}</td>
                                <td className="p-4">{skill.category}</td>
                                <td className="p-4">{skill.subcategory}</td>
                                <td className="p-4">{skill.skill_name}</td>
                                <td className="p-4">{skill.display_order}</td>
                                <td className="p-4 text-center">
                                    <button 
                                        onClick={() => {
                                           if(confirm('本当に削除しますか？')) {
                                              router.delete(route('admin.skills.destroy', skill.id));
                                           }
                                        }}
                                        className="text-red-600 hover:text-red-800"
                                    >
                                        削除
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="6" className="p-8 text-center text-gray-500">データがありません。</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}