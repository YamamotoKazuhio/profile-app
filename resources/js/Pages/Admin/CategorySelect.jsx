/**
 * カテゴリ選択ページ
 * resources/js/Pages/Admin/CategorySelect.jsx
 */
import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function CategorySelect() {
    return (
        <div className="p-8 max-w-4xl mx-auto">
            <Head title="資格・免許管理カテゴリ選択" />
            <h1 className="text-2xl font-bold mb-8">資格・免許マスタ管理</h1>
            <p>管理するマスタを選択してください</p>

            {/* 管理者メニューに戻るボタンの配置 */}
                <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm">
                    <h1 className="text-xl font-bold text-gray-800">資格・免許マスタ管理選択</h1>
                    
                    <Link 
                        href={route('admin.dashboard')} 
                        className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition flex items-center gap-1"
                    >
                        <span>←</span> 管理者メニューへ戻る
                    </Link>
                </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link href={route('admin.drive-licenses.index')} className="p-10 bg-blue-50 border-2 border-blue-200 rounded-xl text-center font-bold text-xl hover:bg-blue-100 transition">
                    運転免許管理
                </Link>
                <Link href={route('admin.it-qualifications.index')} className="p-10 bg-green-50 border-2 border-green-200 rounded-xl text-center font-bold text-xl hover:bg-green-100 transition">
                    IT資格管理
                </Link>
                <Link href={route('admin.other-qualifications.index')} className="p-10 bg-yellow-50 border-2 border-yellow-200 rounded-xl text-center font-bold text-xl hover:bg-yellow-100 transition">
                    その他の資格・免許管理
                </Link>
            </div>
        </div>
    );
}