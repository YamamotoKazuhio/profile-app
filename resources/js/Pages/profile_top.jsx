import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function ProfileTop() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
            <Head title="プロフィール管理" />

            <div className="max-w-md w-full text-center space-y-10 bg-white p-12 rounded-2xl shadow-sm border border-gray-100">
                <div className="space-y-4">
                    {/* シンプルなアイコン */}
                    <div className="flex justify-center">
                        <div className="p-3 bg-indigo-600 rounded-xl shadow-md">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                    </div>
                    
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                        プロフィール管理システム
                    </h1>
                </div>

                {/* ログインボタンのみに集約 */}
                <div className="pt-4">
                    <Link
                        href={route('login')}
                        className="inline-block w-full bg-indigo-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-md active:scale-95 text-lg"
                    >
                        ログインして始める
                    </Link>
                </div>
            </div>

            <footer className="mt-8 text-gray-400 text-xs">
                © 2026 My Profile System.
            </footer>
        </div>
    );
}