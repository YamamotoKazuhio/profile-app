/**
 * 資格・免許の編集で、カテゴリ選択を行うページ
 *  - 自動車等運転免許
 *  - IT資格
 *  - その他資格・免許
 * から選択して、各カテゴリの編集ページへ遷移する
 * 
 * resources/js/Pages/Profile/Qualifications/SelectCategory.jsx
 */

import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function SelectCategory({ target_user_id }) {
    return (
        <div className="p-8 max-w-2xl mx-auto">
            <Head title="資格・免許のカテゴリ選択" />
            <h1 className="text-2xl font-bold mb-6">資格・免許の編集</h1>
            <div className="grid gap-4">
                {/* 各リンクに user_id を付与する */}
                <Link 
                    href={route('profile.drive-licenses.edit', { user_id: target_user_id })} 
                    className="p-6 bg-white shadow rounded-lg hover:bg-indigo-50 border"
                >
                    <h2 className="font-bold text-lg">自動車等運転免許</h2>
                </Link>
                
                <Link 
                    href={route('profile.it-qualifications.edit', { user_id: target_user_id })} 
                    className="p-6 bg-white shadow rounded-lg hover:bg-indigo-50 border"
                >
                    <h2 className="font-bold text-lg">IT資格</h2>
                </Link>
                
                <Link 
                    href={route('profile.other-qualifications.edit', { user_id: target_user_id })} 
                    className="p-6 bg-white shadow rounded-lg hover:bg-indigo-50 border"
                >
                    <h2 className="font-bold text-lg">その他資格・免許</h2>
                </Link>
            </div>
            
            {/* 戻るボタンも対象ユーザーのプロフィールへ */}
            <Link 
                href={route('profile.index', { user_id: target_user_id })} 
                className="mt-6 block text-gray-500"
            >
                ← プロフィールに戻る
            </Link>
        </div>
    );
}