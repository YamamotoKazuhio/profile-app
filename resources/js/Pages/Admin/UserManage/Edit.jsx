// resources/js/Pages/Admin/UserManage/Edit.jsx

import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ user }) {
    // 既存のユーザー情報を初期値にセット
    const { data, setData, patch, processing, errors } = useForm({
        name: user.name,
        email: user.email,
        is_admin: user.is_admin,
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        // resourceルートのupdateはPATCHまたはPUTメソッド
        patch(route('admin.manage-users.update', user.id));
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <Head title="ユーザー編集" />

            <div className="max-w-2xl mx-auto">
                <div className="mb-6 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800">ユーザー編集: {user.name}</h1>
                    <Link href={route('admin.manage-users.index')} className="text-gray-600 hover:underline">
                        戻る
                    </Link>
                </div>

                <div className="bg-white p-8 shadow rounded-xl">
                    <form onSubmit={submit}>
                        {/* 名前 */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">氏名</label>
                            <input
                                type="text"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                            />
                            {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                        </div>

                        {/* メールアドレス */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">メールアドレス</label>
                            <input
                                type="email"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                            />
                            {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                        </div>

                        {/* 権限 */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">権限</label>
                            <div className="flex gap-4">
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        checked={data.is_admin == 0}
                                        onChange={() => setData('is_admin', 0)}
                                        className="text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <span className="ml-2 text-sm text-gray-600">一般ユーザー</span>
                                </label>
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        checked={data.is_admin == 1}
                                        onChange={() => setData('is_admin', 1)}
                                        className="text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <span className="ml-2 text-sm text-gray-600">管理者</span>
                                </label>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-lg mb-6">
                            <p className="text-sm text-gray-500 mb-4">※ パスワードを変更する場合のみ入力してください。</p>
                            
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700">新パスワード</label>
                                <input
                                    type="password"
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    value={data.password}
                                    onChange={e => setData('password', e.target.value)}
                                />
                                {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">新パスワード確認</label>
                                <input
                                    type="password"
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    value={data.password_confirmation}
                                    onChange={e => setData('password_confirmation', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition"
                            >
                                更新する
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
