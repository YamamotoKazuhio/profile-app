// resources/js/Pages/Admin/UserManage/Index.jsx

import React from 'react';
import { Head, Link, router } from '@inertiajs/react';

export default function ProfileList({ users }) {
    
    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <Head title="ユーザープロフィール一覧" />

            <div className="max-w-7xl mx-auto">
                {/* ヘッダーエリア */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">ユーザープロフィール一覧</h1>
                        <p className="text-sm text-gray-600">社員のプロフィールの確認を行います。</p>
                    </div>
                    <div className="flex gap-4">
                        <Link 
                            href={route('admin.dashboard')} 
                            className="text-gray-600 hover:text-gray-900 px-4 py-2 text-sm font-medium transition"
                        >
                            ← 管理者メニューへ戻る
                        </Link>
                    </div>
                </div>

                {/* ユーザー一覧テーブル */}
                <div className="bg-white shadow rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">社員番号 / ID</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">氏名 / 部署</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">入力状況</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">権限</th>
                                    <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">操作</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {users.length > 0 ? users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-bold text-gray-900">{user.employee_number || '---'}</div>
                                            <div className="text-xs text-gray-500 font-mono">#{user.id}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-bold text-gray-900">{user.full_name || user.name}</div>
                                            <div className="text-xs text-gray-600">{user.department || '未設定'}</div>
                                            <div className="text-[10px] text-gray-400">{user.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex flex-col gap-1">
                                                <span className={`text-xs ${user.careers_count > 0 ? 'text-blue-600 font-bold' : 'text-gray-400'}`}>
                                                    職務経歴: {user.careers_count}件
                                                </span>
                                                <span className={`text-xs ${user.skills_count > 0 ? 'text-green-600 font-bold' : 'text-gray-400'}`}>
                                                    スキル: {user.skills_count}件
                                                </span>
                                                <span className={`text-xs ${user.qualifications_count > 0 ? 'text-orange-600 font-bold' : 'text-gray-400'}`}>
                                                    資格・免許: {user.qualifications_count}件
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {user.is_admin ? (
                                                <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-bold">管理者</span>
                                            ) : (
                                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">一般</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end items-center gap-4">
                                                <Link 
                                                    href={route('profile.index', { user_id: user.id })}
                                                    className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-3 py-1 rounded transition font-bold"
                                                >
                                                    詳細表示
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-12 text-center text-gray-400 italic bg-white">
                                            登録されているユーザーがいません。
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}