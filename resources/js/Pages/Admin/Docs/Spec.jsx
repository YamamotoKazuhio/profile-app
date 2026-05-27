// resources/js/Pages/Admin/Docs/Spec.jsx

import React from "react";
import { Head } from "@inertiajs/react";

export default function Spec() {
    const menuItems = [
        { id: "requirements", label: "要件定義書（システム概要・アクター）" },
        { id: "features", label: "機能要件（共通・プロフィール・スキル）" },
        { id: "data-requirements", label: "データ要件（DB構造・整合性）" },
        { id: "basic-design", label: "基本設計（方針・画面遷移）" },
        { id: "table-design", label: "データモデル（テーブル設計詳細）" },
        { id: "api-design", label: "主要処理・APIリクエスト設計" },
    ];

    return (
        <div className="min-h-screen bg-slate-100 p-4 md:p-8">
            <Head title="システム仕様書（定義書）" />
            <div className="max-w-7xl mx-auto">
                {/* ヘッダー */}
                <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm border">
                    <span className="text-slate-500 font-bold flex items-center gap-2">
                        <span>📝</span> プロフィール管理システム /
                        内部設計定義書
                    </span>
                    <button
                        onClick={() => window.close()}
                        className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition font-medium"
                    >
                        このタブを閉じる
                    </button>
                </div>

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* 左側サイド目次 */}
                    <aside className="lg:w-64 flex-shrink-0">
                        <div className="bg-white p-4 rounded-xl shadow-sm border sticky top-6">
                            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">
                                ドキュメント目次
                            </h2>
                            <nav className="space-y-1">
                                {menuItems.map((item) => (
                                    <a
                                        key={item.id}
                                        href={`#${item.id}`}
                                        className="block text-xs text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 px-3 py-2 rounded-lg font-medium transition leading-relaxed"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    {/* 右側メイン文書 */}
                    <main className="flex-1 bg-white p-6 md:p-10 rounded-xl shadow-sm border space-y-10 text-slate-800">
                        <section id="requirements" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">
                                1. 要件定義書 & システム概要
                            </h2>
                            <p className="text-sm leading-relaxed mb-4">
                                本システムは社内エンジニアおよび職員の「基本情報」「ITスキル熟練度」「資格・免許」「職務経歴（キャリア）」を統合して管理し、適材適所の配置検討や、対外的なスキルシート（PDF）の即時出力を可能にするシステムである。
                            </p>
                            <h3 className="font-bold text-xs text-indigo-700 uppercase tracking-wider mb-2">
                                ■ 利用者（アクター）要件
                            </h3>
                            <ul className="list-disc pl-5 text-sm space-y-2 text-slate-600">
                                <li>
                                    <span className="font-bold text-slate-800">
                                        一般ユーザー（社員・エンジニア）:
                                    </span>{" "}
                                    自身のプロフィールの閲覧、顔写真のアップロード、スキルレベルの5段階自己評価登録、取得資格の選択、職務経歴の追加・編集を行う。
                                </li>
                                <li>
                                    <span className="font-bold text-slate-800">
                                        管理者（人事・所属長）:
                                    </span>{" "}
                                    全アクターのプロフィール検索・完全な閲覧、マスタデータ（スキル・資格）のインポート・エクスポート（CSV）、アカウント発行、各ユーザーデータのPDF出力を行う。
                                </li>
                            </ul>
                        </section>

                        <section id="features" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">
                                2. 機能要件詳細
                            </h2>
                            <div className="space-y-4 text-sm leading-relaxed">
                                <div>
                                    <h3 className="font-bold text-slate-800">
                                        2.1 認証・共通基盤
                                    </h3>
                                    <p className="text-slate-600 text-xs mt-0.5">
                                        Laravel
                                        Breezeをベースとしたセッション認証。is_adminフラグによるルーティングガードおよびInertiaコンポーネントの表示制御を行う。
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800">
                                        2.2 ユーザープロフィール・スキル管理機能
                                    </h3>
                                    <p className="text-slate-600 text-xs mt-0.5">
                                        氏名（よみがな）、社員番号、所属部署、入社年月日、住所区分（国内/海外）の登録。
                                        ITスキルは、マスタ化された「Microsoft製品」「開発言語」等の大カテゴリ毎に、熟練度（Lv1〜5）、経験年数（1年未満、1〜5年、5年以上など）、備考をセットで多対多保存する。
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800">
                                        2.3 職務経歴（キャリア）管理機能
                                    </h3>
                                    <p className="text-slate-600 text-xs mt-0.5">
                                        従事したプロジェクトの「期間（開始・終了年月）」「業務内容」「役割・フェーズ」「作業項目（複数選択）」「使用技術（スキルマスタ紐付け）」を、構造化データとして時系列（降順）で管理・保存可能とする。
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section id="data-requirements" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">
                                3. データ（非機能・データベース）要件
                            </h2>
                            <p className="text-sm leading-relaxed mb-3">
                                データの整合性とカスケード（連動）要件、高トラフィック時のマスタ検索の最適化設計方針。
                            </p>
                            <div className="bg-slate-50 p-4 rounded-xl border text-xs text-slate-600 space-y-2">
                                <p>
                                    •{" "}
                                    <span className="font-bold text-slate-800">
                                        整合性要件:
                                    </span>{" "}
                                    ユーザーアカウント（users）が削除された場合、紐づく
                                    `profiles`, `user_skills`,
                                    `user_qualifications`, `careers`
                                    などのトランザクションデータは完全に自動カスケード削除（物理削除）され、迷子データを残さない構造とする。
                                </p>
                                <p>
                                    •{" "}
                                    <span className="font-bold text-slate-800">
                                        パフォーマンス要件:
                                    </span>{" "}
                                    各マスタ（skills,
                                    qualifications）は表示順（display_order）インデックスを持ち、ユーザー一覧および詳細描画時のレスポンスを100ms以内に抑える。
                                </p>
                            </div>
                        </section>

                        <section id="basic-design" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">
                                4. 基本設計（画面遷移・アクセス権限）
                            </h2>
                            <p className="text-sm leading-relaxed mb-3">
                                システム内のアクセス制御および遷移図に基づくエンドポイント設計。
                            </p>
                            <table className="w-full text-xs text-left border border-slate-200">
                                <thead className="bg-slate-50 font-bold border-b">
                                    <tr>
                                        <th className="p-2 border-r">
                                            URLパス
                                        </th>
                                        <th className="p-2 border-r">
                                            機能・対象画面
                                        </th>
                                        <th className="p-2">アクセス権限</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    <tr>
                                        <td className="p-2 border-r font-mono text-indigo-600">
                                            /profile
                                        </td>
                                        <td className="p-2 border-r">
                                            プロフィールTOP（Index）
                                        </td>
                                        <td className="p-2">
                                            ログイン済みの全ユーザー
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r font-mono text-indigo-600">
                                            /admin/dashboard
                                        </td>
                                        <td className="p-2 border-r">
                                            管理者メニュー（ダッシュボード）
                                        </td>
                                        <td className="p-2 font-bold text-red-600">
                                            管理者のみ (is_admin == true)
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="p-2 border-r font-mono text-indigo-600">
                                            /admin/skills
                                        </td>
                                        <td className="p-2 border-r">
                                            スキルマスタ項目設定・CSV制御
                                        </td>
                                        <td className="p-2 font-bold text-red-600">
                                            管理者のみ
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </section>

                        <section id="table-design" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">
                                5. データモデル（主要テーブル設計）
                            </h2>
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-bold text-xs text-slate-700 mb-1">
                                        ■ users テーブル（コア認証）
                                    </h4>
                                    <pre className="bg-slate-900 text-slate-200 p-3 rounded-lg text-xs overflow-x-auto">
                                        {`id (BIGINT, PK)
                                            name (VARCHAR)
                                            email (VARCHAR, Unique)
                                            password (VARCHAR)
                                            is_admin (BOOLEAN, default: false)
                                            employee_number (VARCHAR, Nullable)
                                            department (VARCHAR, Nullable)
                                            joined_date (DATE, Nullable)
                                            furigana (VARCHAR, Nullable)`}
                                    </pre>
                                </div>
                                <div>
                                    <h4 className="font-bold text-xs text-slate-700 mb-1">
                                        ■ profiles テーブル（基本拡張情報）
                                    </h4>
                                    <pre className="bg-slate-900 text-slate-200 p-3 rounded-lg text-xs overflow-x-auto">
                                        {`id (BIGINT, PK)
                                            user_id (BIGINT, FK -> users.id, Cascade)
                                            location_type (ENUM['domestic', 'overseas'])
                                            location (VARCHAR) -- 住所または国名
                                            photo_path (VARCHAR, Nullable)
                                            hobbies (TEXT, Nullable)`}
                                    </pre>
                                </div>
                            </div>
                        </section>

                        <section id="api-design" className="scroll-mt-6">
                            <h2 className="text-lg font-bold text-slate-900 border-b-2 border-indigo-500 pb-1.5 mb-3">
                                6. 主要処理・APIペイロード設計
                            </h2>
                            <p className="text-sm leading-relaxed mb-3">
                                Inertia.jsがフロント・バックエンド間でやり取りするJSON構造定義。
                            </p>

                            <h4 className="font-bold text-xs text-slate-700 mb-1">
                                ・職務経歴保存リクエスト (POST /profile/careers)
                            </h4>
                            <pre className="bg-slate-900 text-emerald-400 p-4 rounded-lg text-xs overflow-x-auto font-mono">
                                {`{
                                    "careers": [
                                        {
                                            "start_year_month": "2025-03",
                                            "end_year_month": "2026-03",
                                            "business_content": "Attendance settlement system開発",
                                            "phase_role": "プログラミング",
                                            "work_items": ["企画設計", "プログラミング", "テスト・評価"],
                                            "skill_ids": [1, 5, 12]
                                        }
                                    ]
                                }`}
                            </pre>
                        </section>
                    </main>
                </div>
            </div>
        </div>
    );
}
