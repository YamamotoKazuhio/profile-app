import React from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Guide() {
    // 画面左側の目次リンク用データ
    const menuItems = [
        { id: 'account', label: '1. アカウント管理（ログイン・マイページ）' },
        { id: 'profile', label: '2. プロフィール詳細の編集' },
        { id: 'skills', label: '3. スキル情報の登録・編集' },
        { id: 'qualifications', label: '4. 資格・免許の登録・編集' },
        { id: 'careers', label: '5. 職務経歴（キャリア）の登録・編集' },
        { id: 'faq', label: '6. よくある質問・トラブルシューティング' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">
            <Head title="操作ガイド（ユーザー向け）" />

            <div className="max-w-7xl mx-auto">
                {/* ヘッダーエリア */}
                <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm">
                    <span className="text-gray-400 font-bold">My Profile System / 操作ガイド</span>
                    <Link
                        href={route('profile.index')}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1"
                    >
                        <span>←</span> プロフィールへ戻る
                    </Link>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* 左側：サイドナビゲーション（目次） */}
                    <aside className="lg:w-64 flex-shrink-0">
                        <div className="bg-white p-4 rounded-xl shadow-sm sticky top-8">
                            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 px-2">目次</h2>
                            <nav className="space-y-1">
                                {menuItems.map((item) => (
                                    <a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        className="block text-sm text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 px-3 py-2.5 rounded-lg font-medium transition"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    {/* 右側：操作ガイド詳細コンテンツ */}
                    <main className="flex-1 bg-white p-6 md:p-10 rounded-xl shadow-sm space-y-12">
                        <div className="border-b pb-4">
                            <h1 className="text-2xl font-extrabold text-gray-950">画面操作・機能ガイド</h1>
                            <p className="text-gray-500 text-sm mt-2">
                                本システムでは、ご自身のプロフィール情報、保有スキル、資格・免許、および職務経歴を登録・編集することができます。
                            </p>
                        </div>

                        {/* 1. アカウント管理 */}
                        <section id="account" className="scroll-mt-6">
                            <h2 className="text-xl font-bold text-gray-900 border-b-2 border-indigo-500 pb-2 mb-4">
                                アカウント管理（ログイン・マイページ）
                            </h2>
                            <div className="space-y-4 text-gray-700">
                                <div>
                                    <h3 className="font-bold text-indigo-700">◆ ログイン</h3>
                                    <p className="mt-1 pl-4 border-l-2 border-gray-200">
                                        システム管理者に発行されたメールアドレスとパスワードを入力してログインします。
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-indigo-700">◆ マイページ（プロフィールTOP）</h3>
                                    <p className="mt-1 pl-4 border-l-2 border-gray-200">
                                        ログイン後、ご自身の登録情報（基本情報・スキル・資格・職歴）が一覧で確認できる「プロフィールTOP」画面が表示されます。
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* 2. プロフィール詳細の編集 */}
                        <section id="profile" className="scroll-mt-6">
                            <h2 className="text-xl font-bold text-gray-900 border-b-2 border-indigo-500 pb-2 mb-4">
                                プロフィール詳細の編集
                            </h2>
                            <p className="text-gray-700 mb-4">ご自身の基本情報を更新します。</p>
                            <div className="bg-gray-50 p-4 rounded-xl border mb-4">
                                <p className="font-semibold text-sm text-gray-800">【操作手順】</p>
                                <ol className="list-decimal pl-5 mt-2 space-y-1 text-sm text-gray-700">
                                    <li>プロフィールTOP画面の <span className="font-bold text-indigo-600">「情報を編集する」</span> ボタンをクリックします。</li>
                                    <li>以下の必要項目を入力・変更してください。</li>
                                </ol>
                            </div>
                            <table className="w-full text-sm text-left border-collapse border border-gray-200 mt-4">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-200">
                                        <th className="p-3 border-r border-gray-200 font-bold text-gray-700 w-1/3">入力項目</th>
                                        <th className="p-3 font-bold text-gray-700">内容・制限事項</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="p-3 border-r font-medium text-gray-900">氏名 / よみがな <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded ml-1 font-bold">必須</span></td>
                                        <td className="p-3 text-gray-600">個人の正確な氏名、およびフリガナを入力します。</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border-r font-medium text-gray-900">社員番号 / 入社年月日 / 所属部署</td>
                                        <td className="p-3 text-gray-600">社内データに基づき各項目を入力・確認します。</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border-r font-medium text-gray-900">お住まい</td>
                                        <td className="p-3 text-gray-600">国内・海外の選択、および詳細な住所や国名を入力します。</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border-r font-medium text-gray-900">顔写真のアップロード</td>
                                        <td className="p-3 text-gray-600">任意項目：JPG / PNG形式、最大2MBまで対応しています。</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border-r font-medium text-gray-900">趣味・特技</td>
                                        <td className="p-3 text-gray-600">自由記述形式で入力が可能です。</td>
                                    </tr>
                                </tbody>
                            </table>
                            <p className="mt-4 text-sm text-green-700 bg-green-50 p-3 rounded-lg font-medium">
                                💡 入力後、「情報を更新しました」のメッセージが表示されれば完了です。
                            </p>
                        </section>

                        {/* 3. スキル情報の登録・編集 */}
                        <section id="skills" className="scroll-mt-6">
                            <h2 className="text-xl font-bold text-gray-900 border-b-2 border-indigo-500 pb-2 mb-4">
                                スキル情報の登録・編集
                            </h2>
                            <p className="text-gray-700 mb-4">ご自身の業務スキルやツール経験を5段階のレベルで登録します。</p>
                            <div className="bg-gray-50 p-4 rounded-xl border space-y-3">
                                <p className="font-semibold text-sm text-gray-800">【操作手順】</p>
                                <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                                    <li>プロフィールTOP画面のスキルセクションにある <span className="font-bold text-indigo-600">「スキルを編集する」</span> ボタンをクリックします。</li>
                                    <li>「Microsoft製品」「開発言語」などのカテゴリごとにマスタ化されたスキル一覧が表示されます。</li>
                                    <li>保有しているスキルのチェックボックスをONにし、以下の詳細を選択・入力します。</li>
                                </ol>
                                <div className="bg-white p-3 rounded border text-sm space-y-2 text-gray-600 ml-4">
                                    <p>• <span className="font-bold text-gray-800">熟練度（レベル）：</span>1（入門・見習い）〜 5（専門家・指導可能）の5段階から選択</p>
                                    <p>• <span className="font-bold text-gray-800">経験年数：</span>「1年未満」「1〜5年」「5年以上」などから選択</p>
                                    <p>• <span className="font-bold text-gray-800">備考（任意）：</span>具体的なバージョンや特記事項があれば自由に入力</p>
                                </div>
                                <ol className="list-decimal pl-5 text-sm text-gray-700" start="4">
                                    <li>最下部の「保存」ボタンをクリックすると、プロフィールに反映されます。</li>
                                </ol>
                            </div>
                        </section>

                        {/* 4. 資格・免許の登録・編集 */}
                        <section id="qualifications" className="scroll-mt-6">
                            <h2 className="text-xl font-bold text-gray-900 border-b-2 border-indigo-500 pb-2 mb-4">
                                資格・免許の登録・編集
                            </h2>
                            <p className="text-gray-700 mb-4">保有している運転免許、IT資格、その他の資格を登録します。</p>
                            <div className="bg-gray-50 p-4 rounded-xl border">
                                <p className="font-semibold text-sm text-gray-800">【操作手順】</p>
                                <ol className="list-decimal pl-5 mt-2 space-y-2 text-sm text-gray-700">
                                    <li>プロフィールTOP画面の資格セクションにある<span className="font-bold text-indigo-600">「資格・免許を編集する」</span>ボタンをクリックします。</li>
                                    <li>カテゴリ選択画面が表示されます。登録したいカテゴリ（「運転免許の編集」「IT資格の編集」「その他の資格の編集」）のいずれかを選択してください。</li>
                                    <li>各マスタ一覧から保有している資格にチェックを入れます。</li>
                                    <li><span className="font-bold text-indigo-600">「 更新 」</span>ボタンをクリックすると、選択した資格が一括でプロフィールに同期されます。</li>
                                </ol>
                            </div>
                        </section>

                        {/* 5. 職務経歴（キャリア）の登録・編集 */}
                        <section id="careers" className="scroll-mt-6">
                            <h2 className="text-xl font-bold text-gray-900 border-b-2 border-indigo-500 pb-2 mb-4">
                                職務経歴（キャリア）の登録・編集
                            </h2>
                            <p className="text-gray-700 mb-4">これまでに従事したプロジェクトや業務内容の経歴を登録・更新します。</p>
                            <div className="bg-gray-50 p-4 rounded-xl border space-y-3">
                                <p className="font-semibold text-sm text-gray-800">【操作手順】</p>
                                <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">
                                    <li>プロフィールTOP画面の職務経歴セクションにある<span className="font-bold text-indigo-600">「職務経歴を編集する」</span>ボタンをクリックします。</li>
                                    <li>過去の経歴が時系列（新しい順）に表示されます。</li>
                                    <li>「経歴を追加する」または既存の経歴の編集エリアにて、必要項目（期間、業務内容、役割、使用技術など）を入力します。</li>
                                </ol>
                            </div>
                        </section>

                        {/* 6. よくある質問 */}
                        <section id="faq" className="scroll-mt-6">
                            <h2 className="text-xl font-bold text-gray-900 border-b-2 border-indigo-500 pb-2 mb-4">
                                よくある質問・トラブルシューティング
                            </h2>
                            <div className="space-y-6">
                                <div className="bg-gray-50 p-4 rounded-xl border-l-4 border-indigo-500">
                                    <p className="font-bold text-gray-900 text-sm">Q. 他のユーザーのプロフィールを編集することはできますか？</p>
                                    <p className="text-gray-600 text-sm mt-2 pl-2">
                                        <span className="font-bold text-gray-800">A. できません。</span>一般ユーザーはご自身のプロフィールのみ編集可能です。
                                    </p>
                                </div>

                                <div className="bg-gray-50 p-4 rounded-xl border-l-4 border-indigo-500">
                                    <p className="font-bold text-gray-900 text-sm">Q. 写真のアップロードでエラーが出ます。</p>
                                    <p className="text-gray-600 text-sm mt-2 pl-2">
                                        <span className="font-bold text-gray-800">A. ファイルのサイズが2MBを超えているか、画像以外のファイルを選択している可能性があります。</span>ファイルの形式（.jpg, .png）と容量をご確認ください。
                                    </p>
                                </div>
                            </div>
                        </section>
                    </main>
                </div>
            </div>
        </div>
    );
}