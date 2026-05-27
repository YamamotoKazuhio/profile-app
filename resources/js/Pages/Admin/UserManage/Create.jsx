// resources/js/Pages/Admin/UserManage/Create.jsx

import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create() {
    // useFormを使ってフォームの状態を管理
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        is_admin: 0, //デフォルトは一般ユーザー
        full_name: '',        
        furigana: '',         
        employee_number: '',  
        department: '',       
        joined_date: '',   
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.manage-users.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <Head title="ユーザー新規登録" />

            <div className="max-w-2xl mx-auto">
                <div className="mb-6 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800">ユーザー新規登録</h1>
                    <Link href={route('admin.manage-users.index')} className="text-gray-600 hover:underline">
                        戻る
                    </Link>
                </div>

                <div className="bg-white p-8 shadow rounded-xl">
                    <form onSubmit={submit}>
                        {/* アカウント名 */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">アカウント名（表示用）</label>
                            <input
                                type="text"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                            />
                            {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                        </div>

                        {/* 氏名（フルネーム） */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">氏名（フルネーム）</label>
                            <input
                                type="text"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                value={data.full_name}
                                onChange={e => setData('full_name', e.target.value)}
                            />
                            {errors.full_name && <div className="text-red-500 text-xs mt-1">{errors.full_name}</div>}
                        </div>

                        {/* フリガナ */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">フリガナ</label>
                            <input
                                type="text"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                value={data.furigana}
                                onChange={e => setData('furigana', e.target.value)}
                            />
                            {errors.furigana && <div className="text-red-500 text-xs mt-1">{errors.furigana}</div>}
                        </div>

                        {/* 社員番号 */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">社員番号</label>
                            <input
                                type="text"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                value={data.employee_number}
                                onChange={e => setData('employee_number', e.target.value)}
                            />
                            {errors.employee_number && <div className="text-red-500 text-xs mt-1">{errors.employee_number}</div>}
                        </div>

                        {/* 所属部署 */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">所属部署</label>
                            <input
                                type="text"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                value={data.department}
                                onChange={e => setData('department', e.target.value)}
                            />
                            {errors.department && <div className="text-red-500 text-xs mt-1">{errors.department}</div>}
                        </div>

                        {/* 入社日 */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">入社日</label>
                            <input
                                type="date"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                value={data.joined_date}
                                onChange={e => setData('joined_date', e.target.value)}
                            />
                            {errors.joined_date && <div className="text-red-500 text-xs mt-1">{errors.joined_date}</div>}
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

                        {/* 権限設定 */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">権限</label>
                            <div className="flex gap-4">
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        name="is_admin"
                                        value="0"
                                        checked={data.is_admin == 0}
                                        onChange={e => setData('is_admin', e.target.value)}
                                        className="text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <span className="ml-2 text-sm text-gray-600">一般ユーザー</span>
                                </label>
                                <label className="flex items-center">
                                    <input
                                        type="radio"
                                        name="is_admin"
                                        value="1"
                                        checked={data.is_admin == 1}
                                        onChange={e => setData('is_admin', e.target.value)}
                                        className="text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <span className="ml-2 text-sm text-gray-600">管理者</span>
                                </label>
                            </div>
                        </div>

                        <hr className="my-6" />

                        {/* パスワード */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">初期パスワード</label>
                            <input
                                type="password"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                            />
                            {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                        </div>

                        {/* パスワード確認 */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700">パスワード確認</label>
                            <input
                                type="password"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                value={data.password_confirmation}
                                onChange={e => setData('password_confirmation', e.target.value)}
                            />
                        </div>

                        <div className="flex justify-end pt-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition disabled:opacity-50"
                            >
                                ユーザーを登録する
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
