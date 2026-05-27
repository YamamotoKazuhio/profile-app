/**
 * ユーザー管理のインデックスページ
 * resources/js/Pages/Admin/User/Index.jsx
 */
import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Index({ users = [] }) {
    const { post } = useForm();

    // 削除処理
    const handleDelete = (userId, name) => {
        if (confirm(`${name} さんを削除してもよろしいですか？`)) {
            post(route('admin.manage-users.destroy', userId), {
                _method: 'DELETE',
            });
        }
    };

    return (
        <div className="p-6">
            <Head title="アカウント管理" />
            
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">アカウント管理</h1>
                <Link 
                    href={route('admin.manage-users.create')} 
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    新規ユーザー登録
                </Link>
            </div>

            <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-200">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-4 border-b">社員番号</th>
                            <th className="p-4 border-b">氏名</th>
                            <th className="p-4 border-b">ふりがな</th>
                            <th className="p-4 border-b">メールアドレス</th>
                            <th className="p-4 border-b">所属</th>
                            <th className="p-4 border-b">入社日</th>
                            <th className="p-4 border-b text-center">操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length > 0 ? (
                            users.map(user => (
                                <tr key={user.id} className="border-t hover:bg-gray-50">
                                    <td className="p-4">{user.employee_number}</td>
                                    <td className="p-4 font-medium">{user.full_name}</td>
                                    <td className="p-4">{user.furigana}</td>
                                    <td className="p-4">{user.email}</td>
                                    <td className="p-4">{user.department}</td>
                                    <td className="p-4">{user.joined_date}</td>
                                    <td className="p-4 text-center space-x-2">
                                        <Link 
                                            href={route('admin.manage-users.edit', user.id)} 
                                            className="text-indigo-600 hover:text-indigo-900"
                                        >
                                            編集
                                        </Link>
                                        <button 
                                            onClick={() => handleDelete(user.id, user.full_name)}
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            削除
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="p-8 text-center text-gray-500">
                                    ユーザーが登録されていません。
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}