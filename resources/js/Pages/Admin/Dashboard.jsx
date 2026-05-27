// resources/js/Pages/Admin/Dashboard.jsx

import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Dashboard({ auth }) {
    const { post } = useForm();

    // サインオフ処理
    const handleLogout = (e) => {
        e.preventDefault();
        if (confirm('サインオフしますか？')) {
            post(route('logout'));
        }
    };

    // ルートが安全に存在するかチェックして返す補助関数（クラッシュ完全防止）
    const safeRoute = (routeName, fallback = '#') => {
        try {
            return route(routeName);
        } catch (e) {
            console.warn(`Route [${routeName}] は web.php で定義されていません。フォールバック先の [#] を使用します。`);
            return fallback;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <Head title="管理者メニュー" />

            <div className="max-w-4xl mx-auto">
                {/* ヘッダーエリア */}
                <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-xl shadow-sm border-b">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">管理者専用メニュー</h1>
                        <p className="text-sm text-gray-600 mt-1">ログイン中：{auth.user.name} さん</p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-gray-50 hover:bg-red-50 text-gray-600 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-bold transition duration-200"
                    >
                        サインオフ
                    </button>
                </div>

                {/* メイングリッドエリア */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* 1. ユーザーアカウント管理 */}
                    <Link href={safeRoute('admin.manage-users.index')} className="group flex flex-col justify-between bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all duration-200">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl">⚙️</span>
                                <h2 className="text-xl font-bold text-gray-800 group-hover:text-emerald-600 transition-colors">ユーザーアカウント管理</h2>
                            </div>
                            <p className="text-gray-600 text-sm">アカウントの新規作成、権限（管理者フラグ）の変更、削除を行います。</p>
                        </div>
                        <span className="text-emerald-600 font-bold mt-4 text-right group-hover:translate-x-1 transition-transform">管理する →</span>
                    </Link>

                    {/* 2. ユーザープロフィール一覧 (web.phpの 'admin.users.index' に修正) */}
                    <Link href={safeRoute('admin.users.index')} className="group flex flex-col justify-between bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all duration-200">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl">👤</span>
                                <h2 className="text-xl font-bold text-gray-800 group-hover:text-emerald-600 transition-colors">ユーザープロフィール一覧</h2>
                            </div>
                            <p className="text-gray-600 text-sm">全社員のプロフィール更新状況、スキル、資格、職歴を一覧で検索・閲覧・PDF出力できます。</p>
                        </div>
                        <span className="text-emerald-600 font-bold mt-4 text-right group-hover:translate-x-1 transition-transform">閲覧・出力する →</span>
                    </Link>

                    {/* 3. ITスキル項目管理 (web.phpの resource名 'admin.skills.index' に修正) */}
                    <Link href={safeRoute('admin.skills.index')} className="group flex flex-col justify-between bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all duration-200">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl">💻</span>
                                <h2 className="text-xl font-bold text-gray-800 group-hover:text-emerald-600 transition-colors">ITスキル項目管理</h2>
                            </div>
                            <p className="text-gray-600 text-sm">スキル登録画面のプルダウンやマスタ（言語、ツール、カテゴリ等）の追加・編集・CSV制御を行います。</p>
                        </div>
                        <span className="text-emerald-600 font-bold mt-4 text-right group-hover:translate-x-1 transition-transform">設定する →</span>
                    </Link>

                    {/* 4. 資格・免許管理 (web.phpの 'admin.master.select' に修正) */}
                    <Link href={safeRoute('admin.master.select')} className="group flex flex-col justify-between bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all duration-200">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-2xl">🪪</span>
                                <h2 className="text-xl font-bold text-gray-800 group-hover:text-emerald-600 transition-colors">資格・免許管理</h2>
                            </div>
                            <p className="text-gray-600 text-sm">運転免許、公的資格、ベンダー資格など、ユーザーが選択可能な資格マスタの一覧・CSV制御を行います。</p>
                        </div>
                        <span className="text-emerald-600 font-bold mt-4 text-right group-hover:translate-x-1 transition-transform">設定する →</span>
                    </Link>

                    {/* 5. マニュアル項目（大項目） */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4 border-b pb-3">
                            <span className="text-2xl">📚</span>
                            <h2 className="text-xl font-bold text-gray-800">システムマニュアル・ドキュメント</h2>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">システムの設計仕様および管理者向けの操作手順書を個別に確認できます。</p>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* 仕様書リンク */}
                            <a 
                                href={safeRoute('admin.docs.spec')} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex items-center justify-between p-4 bg-slate-50 hover:bg-indigo-50 border rounded-xl font-semibold text-gray-700 hover:text-indigo-700 transition"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-xl">📝</span>
                                    <div>
                                        <p>システム仕様書（定義書）</p>
                                        <p className="text-xs text-gray-400 font-normal mt-0.5">設計・テーブル定義・API仕様</p>
                                    </div>
                                </div>
                                <span className="text-xs bg-white border px-2 py-1 rounded shadow-sm">別タブ ↗</span>
                            </a>

                            {/* 管理者用操作ガイドリンク */}
                            <a 
                                href={safeRoute('admin.docs.guide')} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex items-center justify-between p-4 bg-slate-50 hover:bg-indigo-50 border rounded-xl font-semibold text-gray-700 hover:text-indigo-700 transition"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-xl">🛠️</span>
                                    <div>
                                        <p>管理者用操作ガイド</p>
                                        <p className="text-xs text-gray-400 font-normal mt-0.5">アカウント運用・マスタ管理手順</p>
                                    </div>
                                </div>
                                <span className="text-xs bg-white border px-2 py-1 rounded shadow-sm">別タブ ↗</span>
                            </a>
                        </div>
                    </div>

                </div>

                {/* フッターリンク */}
                <div className="mt-12 flex justify-center items-center gap-6">
                    <Link 
                        href={safeRoute('profile.index')} 
                        className="text-gray-500 hover:text-indigo-600 flex items-center gap-1 transition font-medium"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        自分のプロフィールを表示
                    </Link>
                </div>
            </div>
        </div>
    );
}