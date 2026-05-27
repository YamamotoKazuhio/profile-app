/**
 * 資格・免許情報の編集（共通レイアウト作成）
 * resources/js/Pages/Profile/Qualifications/Layouts/QualificationLayout.jsx
 */

import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, usePage } from '@inertiajs/react';

export default function QualificationLayout({ auth, children }) {
    const { url } = usePage();

    // タブの定義
    const tabs = [
        { name: '自動車免許', href: route('qualifications.driver_license.edit'), active: url.includes('driver-license') },
        { name: 'IT資格', href: route('qualifications.it_skill.edit'), active: url.includes('it-skill') },
        { name: 'その他', href: route('qualifications.other.edit'), active: url.includes('other') },
    ];

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    {/* タブナビゲーション */}
                    <div className="flex border-b border-gray-200 mb-6 bg-white shadow-sm rounded-t-lg">
                        {tabs.map((tab) => (
                            <Link
                                key={tab.name}
                                href={tab.href}
                                className={`px-6 py-3 text-sm font-bold border-b-2 transition ${
                                    tab.active 
                                    ? 'border-indigo-500 text-indigo-600' 
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                }`}
                            >
                                {tab.name}
                            </Link>
                        ))}
                    </div>

                    {/* 各ページの内容 */}
                    <div className="bg-white p-6 rounded-b-lg shadow-sm border border-gray-100">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}