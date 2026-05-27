/**
 * 選択画面（メニュー）
 * 自動車免許、IT資格、その他へのリンクを表示します。
 * resources/js/Pages/Admin/QualificationMasters/Select.jsx
 */

import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Select({ auth }) {
    const categories = [
        { name: '自動車免許', query: '自動車免許' },
        { name: 'IT資格', query: 'IT資格' },
        { name: 'その他', query: 'その他' },
    ];

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <Head title="資格種別選択" />

            <div className="max-w-4xl mx-auto">
                {/* 戻るリンク */}
                <div className="mb-6">
                    <Link 
                        href={route('admin.dashboard')} 
                        className="text-gray-500 hover:text-indigo-600 flex items-center gap-1 transition font-medium"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        管理者メニューに戻る
                    </Link>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-xl font-bold mb-8 text-gray-800 text-center">操作する資格種別を選択してください</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {categories.map((cat) => (
                            <Link
                                key={cat.query}
                                href={route('admin.qualification-masters.index', { category: cat.query })}
                                className="p-8 bg-indigo-50 border border-indigo-100 rounded-lg shadow-sm hover:shadow-md transition text-center font-bold text-indigo-700 hover:bg-indigo-100"
                            >
                                <div className="text-3xl mb-2">
                                    {cat.query === '自動車免許' && '🚗'}
                                    {cat.query === 'IT資格' && '💻'}
                                    {cat.query === 'その他' && '📋'}
                                </div>
                                {cat.name} マスタを管理
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
