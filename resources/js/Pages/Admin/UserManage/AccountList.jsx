/**
 * ユーザーアカウント管理ページ
 * - 管理者はユーザーの権限を切り替えたり、アカウントを削除したりできます。
 * - 自分自身の権限変更や削除はできないように制御しています。
 * - フラッシュメッセージで操作結果をユーザーにフィードバックします。
 * 
 *　resources/js/Pages/Admin/UserManage/AccountList.jsx
 *  */

import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function AccountList({ users, auth, flash }) {
    const { delete: destroy, patch, processing } = useForm();

    // 権限の切り替え（管理者 ⇔ 一般）
    const toggleAdmin = (user) => {
        if (user.id === auth.user.id) {
            alert('自分自身の権限は変更できません。');
            return;
        }
        if (confirm(`${user.name} さんの権限を変更してもよろしいですか？`)) {
            patch(route('admin.manage-users.update', user.id), {
                data: { toggle_admin: true },
                preserveScroll: true,
            });
        }
    };

    // ユーザー削除
    const handleDelete = (user) => {
        if (user.id === auth.user.id) {
            alert('自分自身を削除することはできません。');
            return;
        }
        if (confirm(`${user.name} さんのアカウントを完全に削除します。よろしいですか？`)) {
            destroy(route('admin.manage-users.destroy', user.id), {
                preserveScroll: true,
            });
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <Head title="ユーザーアカウント管理" />

            <div className="max-w-6xl mx-auto">
                {/* ヘッダーセクション */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">ユーザーアカウント管理</h1>
                        <p className="text-sm text-gray-600 mt-1">システム利用者の登録情報の編集、権限管理、削除を行います。</p>
                    </div>
                    <Link
                        href={route('admin.manage-users.create')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-lg shadow transition duration-200 flex items-center gap-2"
                    >
                        <span>＋</span> 新規ユーザー登録
                    </Link>
                </div>

                {/* フラッシュメッセージ */}
                {flash?.message && (
                    <div className="mb-4 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 shadow-sm">
                        {flash.message}
                    </div>
                )}
                {flash?.error && (
                    <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 shadow-sm">
                        {flash.error}
                    </div>
                )}

                {/* アカウント一覧テーブル */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">社員番号 / 名前</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">メールアドレス</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">所属</th>
                                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">権限</th>
                                    <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">アクション</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200 text-sm">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="font-bold text-gray-900">{user.employee_number || '---'}</div>
                                            <div className="text-gray-600">{user.name}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                                            {user.email}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                                            {user.department || '未設定'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <button
                                                onClick={() => toggleAdmin(user)}
                                                disabled={processing || user.id === auth.user.id}
                                                className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                                                    user.is_admin 
                                                    ? 'bg-purple-100 text-purple-700 border border-purple-200' 
                                                    : 'bg-gray-100 text-gray-600 border border-gray-200'
                                                } ${user.id === auth.user.id ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-80'}`}
                                            >
                                                {user.is_admin ? '管理者' : '一般'}
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <div className="flex justify-end gap-3">
                                                <Link
                                                    href={route('admin.manage-users.edit', user.id)}
                                                    className="text-indigo-600 hover:text-indigo-900 font-bold transition"
                                                >
                                                    編集
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(user)}
                                                    disabled={processing || user.id === auth.user.id}
                                                    className={`text-red-500 hover:text-red-700 font-bold transition ${
                                                        user.id === auth.user.id ? 'opacity-30 cursor-not-allowed' : ''
                                                    }`}
                                                >
                                                    削除
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {users.length === 0 && (
                        <div className="p-12 text-center text-gray-500">
                            登録されているユーザーがいません。
                        </div>
                    )}
                </div>

                {/* 戻るリンク */}
                <div className="mt-8 text-center">
                    <Link
                        href={route('admin.dashboard')}
                        className="text-gray-500 hover:text-gray-700 text-sm font-medium inline-flex items-center gap-1"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        管理者メニューへ戻る
                    </Link>
                </div>
            </div>
        </div>
    );
}