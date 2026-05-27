// resources/js/Pages/Admin/Docs/Guide.jsx

import React from 'react';
import { Head } from '@inertiajs/react';

export default function Guide() {
    const menuItems = [
        { id: 'access', label: '1. 管理者機能へのアクセス方法' },
        { id: 'user-manage', label: '2.1 ユーザーアカウント管理（作成・削除）' },
        { id: 'profile-view', label: '2.2 プロフィール一覧閲覧と検索・分析' },
        { id: 'pdf-output', label: '2.3 スキルシートPDFダウンロード機能' },
        { id: 'skill-master', label: '2.4 スキルマスタ管理（単一・CSV）' },
        { id: 'qualification-master', label: '2.5 資格・免許マスタ管理（構造・CSV）' },
    ];

    return (
        <div className="min-h-screen bg-slate-100 p-4 md:p-8">
            <Head title="管理者用操作ガイド" />
            <div className="max-w-7xl mx-auto">
                
                {/* ヘッダー */}
                <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm border">
                    <span className="text-slate-500 font-bold flex items-center gap-2">
                        <span>🛠️</span> スキル・資格管理システム / 操作ガイド（管理者向け）
                    </span>
                    <button onClick={() => window.close()} className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition font-medium">
                        このタブを閉じる
                    </button>
                </div>

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* 左側サイド目次 */}
                    <aside className="lg:w-64 flex-shrink-0">
                        <div className="bg-white p-4 rounded-xl shadow-sm border sticky top-6">
                            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">ガイド目次</h2>
                            <nav className="space-y-1">
                                {menuItems.map((item) => (
                                    <a key={item.id} href={`#${item.id}`} className="block text-xs text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 px-3 py-2 rounded-lg font-medium transition leading-relaxed">
                                        {item.label}
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    {/* 右側メイン文書 */}
                    <main className="flex-1 bg-white p-6 md:p-10 rounded-xl shadow-sm border space-y-10 text-slate-800">
                        
                        <div className="border-b pb-4">
                            <h1 className="text-2xl font-extrabold text-slate-900">管理者機能 操作マニュアル</h1>
                            <p className="text-xs text-slate-400 mt-1">人事担当者・システム管理者向け運用の手引き</p>
                        </div>

                        <section id="access" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">1. 管理者機能へのアクセス</h2>
                            <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
                                <p>管理者権限（<span className="font-mono bg-slate-100 px-1 py-0.5 rounded text-red-600">is_admin == true</span>）を持つアカウントでログインすると、プロフィール画面上部に「管理者メニューへ戻る」ボタン、または専用のダッシュボードへのリンクが表示されます。</p>
                                <p>ブラウザから直接 <span className="font-mono text-indigo-600 bg-slate-50 px-1.5 py-0.5 rounded">/admin/dashboard</span> にアクセスすることでも、管理用メインメニューに移動できます。</p>
                            </div>
                        </section>

                        <section id="user-manage" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">2.1 ユーザーアカウント管理</h2>
                            <p className="text-sm leading-relaxed text-slate-600 mb-3">社員のシステム利用アカウントの新規登録、編集、権限変更、および削除を行います。</p>
                            <div className="bg-slate-50 p-4 rounded-xl border text-xs space-y-2 mb-3">
                                <p>• <span className="font-bold">メニュー位置:</span> ユーザー管理 ＞ アカウント一覧 (<span className="font-mono text-indigo-600">/admin/manage-users</span>)</p>
                                <p>• <span className="font-bold">新規登録:</span> 「新規ユーザー登録」ボタンから、氏名、メールアドレス、初期パスワード、および管理者権限の有無（is_admin）を設定して作成します。</p>
                                <p>• <span className="font-bold">アカウント削除:</span> 退職等の理由でアカウントを削除する場合、「削除」ボタンをクリックします。</p>
                            </div>
                            <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-r-lg text-xs text-red-900">
                                <p className="font-bold">⚠️ 注意事項（カスケード削除の警告）</p>
                                <p className="mt-1">アカウントを削除すると、そのユーザーがこれまでに登録したプロフィール基本情報、スキル、保有資格、および職務経歴データも連動して**すべて完全にデータベースから自動削除**されます。復旧はできませんので慎重に実行してください。</p>
                            </div>
                        </section>

                        <section id="profile-view" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">2.2 ユーザープロフィール一覧と検索・分析</h2>
                            <p className="text-sm leading-relaxed text-slate-600 mb-2">全社員が登録したスキルの登録状況や経歴を一覧で俯瞰・検索し、個別の詳細情報を確認します。</p>
                            <p className="text-sm leading-relaxed text-slate-700">一覧画面では、各ユーザーの基本情報とともに「登録スキル数」「資格保有数」「職務経歴数」がカウント表示され、一目で情報の充実度・更新状況を把握可能です。特定のスキルを保有するエンジニアを絞り込む高度な検索機能を有します。</p>
                        </section>

                        <section id="pdf-output" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">2.3 スキルシートPDFダウンロード機能</h2>
                            <div className="bg-slate-50 p-4 rounded-xl border text-xs space-y-1.5">
                                <p><span className="font-bold">メニュー位置:</span> ユーザープロフィール詳細画面 ＞ <span className="text-emerald-700 font-bold">PDFダウンロード</span> ボタン</p>
                                <p><span className="font-bold">仕様と特徴:</span> 画面に表示されている最新のスキル、資格、および職務経歴（期間、プロジェクト名、担当フェーズ、作業項目、使用技術）が自動的に結合され、A4のフォーマットに美しく整形された対外提示用のPDFが即時生成されます。</p>
                            </div>
                        </section>

                        <section id="skill-master" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">2.4 スキルマスタ管理</h2>
                            <p className="text-sm leading-relaxed text-slate-600 mb-3">ユーザーがプロフィールで選択する「ITスキル」の大カテゴリ・中カテゴリ、スキル名称を中央管理します。</p>
                            <div className="space-y-2 text-xs text-slate-700 pl-2">
                                <p>• <span className="font-bold text-slate-900">単一登録:</span> フォームから「カテゴリ」「サブカテゴリ」「スキル名」「表示順（display_order）」を入力して即時登録できます。重複名はバリデーションで弾かれます。</p>
                                <p>• <span className="font-bold text-slate-900">CSVエクスポート:</span> 「CSV出力」ボタンを押すと、登録済みの全スキル定義データをShift-JISまたはUTF-8形式で一括ダウンロードできます。</p>
                                <p>• <span className="font-bold text-slate-900">CSVインポート:</span> 指定のヘッダーフォーマットに沿ったCSVファイルをアップロードすることで、何百件ものスキルを一括更新・新規挿入できます。</p>
                            </div>
                        </section>

                        <section id="qualification-master" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">2.5 資格・免許マスタ管理</h2>
                            <p className="text-sm leading-relaxed text-slate-600 mb-2">ユーザーが選択する「運転免許」「IT資格」「その他の資格」をカテゴリ別に一元管理します。</p>
                            <p className="text-sm leading-relaxed text-slate-700">
                                自動車免許については、大項目（第一種等）、中項目（四輪・特車等）、小項目（免許名）の階層構造で管理。スキルマスタと同様に、画面からの個別登録・編集・削除、およびCSVによる一括インポート／エクスポートに対応しています。
                            </p>
                        </section>

                    </main>
                </div>
            </div>
        </div>
    );
}