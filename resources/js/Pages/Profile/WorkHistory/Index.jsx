/**
 * 職務経歴編集ページ
 * - 経歴の追加・削除
 * - 期間、業務内容、作業項目、スキルの入力
 * - 入力内容をまとめて保存
 *  resources/js/Pages/Profile/WorkHistory/Index.jsx
 */

import React, { useMemo, useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';

export default function Index({ skills, workItems, careers, target_user_id }) {
    // 保存完了時のメッセージ管理用のステート
    const [successMessage, setSuccessMessage] = useState('');

    const { data, setData, post, processing } = useForm({
        target_user_id: target_user_id,
        careers: careers && careers.length > 0 ? careers.map(c => ({
            id: c.id || null,
            period: c.period || '',
            business_content: c.business_content || '',
            phase_role: c.phase_role || '',
            work_items: c.work_items || [],
            skill_ids: c.skill_ids || [],
        })) : [{
            id: null,
            period: '',
            business_content: '',
            phase_role: '',
            work_items: [],
            skill_ids: [],
        }],
    });

    // スキルをカテゴリごとにグループ化
    const groupedSkills = useMemo(() => {
        return skills.reduce((acc, skill) => {
            const category = skill.category || 'その他';
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(skill);
            return acc;
        }, {});
    }, [skills]);

    // 経歴を追加
    const addCareer = () => {
        setData('careers', [
            ...data.careers, 
            { id: null, period: '', business_content: '', phase_role: '', work_items: [], skill_ids: [] }
        ]);
    };

    // 経歴を削除
    const removeCareer = (index) => {
        setData('careers', data.careers.filter((_, i) => i !== index));
    };

    // フィールド更新
    const updateCareer = (index, field, value) => {
        const newCareers = data.careers.map((career, i) => {
            if (i === index) {
                return { ...career, [field]: value };
            }
            return career;
        });
        setData('careers', newCareers);
    };

    // チェックボックスのトグル処理
    const toggleArrayField = (careerIndex, field, value) => {
        const newCareers = data.careers.map((career, i) => {
            if (i === careerIndex) {
                const currentArray = career[field] || [];
                const newArray = currentArray.includes(value)
                    ? currentArray.filter(item => item !== value)
                    : [...currentArray, value];
                return { ...career, [field]: newArray };
            }
            return career;
        });
        setData('careers', newCareers);
    };

    // 保存処理
    const handleSubmit = () => {
        post(route('profile.work-history.store'), {
            onSuccess: () => {
                // 1. ブラウザ標準のポップアップを表示（OKが押されるまでここで処理が止まります）
                alert('職務経歴を保存しました。');

                // 2. OKが押されたら、即座にプロフィール画面へ移動
                router.visit(`/profile?user_id=${target_user_id}`);
            },
            onError: () => {
                alert('保存に失敗しました。入力内容を確認してください。');
            }
        });
    };

    // 画面全体のEnterキーによる誤送信・誤遷移を完全に防ぐフィルター
    const blockGlobalEnter = (e) => {
        if (e.key === 'Enter') {
            // 日本語入力の文字変換確定（IME）のEnterはスルーして、文字入力を邪魔しない
            if (e.nativeEvent.isComposing) {
                return;
            }

            // 業務内容（textarea）での純粋な改行目的のEnter「以外」は、すべてイベントを即死させる
            if (e.target.tagName !== 'TEXTAREA') {
                e.preventDefault();
                e.stopPropagation();
            }
            
            // textareaであっても、Inertiaの自動サブミットにイベントが伝播するのをここで完全にブロック
            e.stopPropagation();
        }
    };

    return (
        // 最外殻のdivで、配下の全Enterキーの挙動を監視・奪取します
        <div 
            className="p-6 max-w-4xl mx-auto relative"
            onKeyDownCapture={blockGlobalEnter} // ⚡️ ここでEnterキーの挙動を完全支配
        >
            <Head title="職務経歴編集" />
            
            {/* メッセージ表示用の領域 */}
            {successMessage && (
                <>
                    <style>{`
                        @keyframes slideInBounce {
                            0% { transform: translate(-50%, -100px); opacity: 0; }
                            60% { transform: translate(-50%, 25px); opacity: 1; }
                            80% { transform: translate(-50%, 15px); }
                            100% { transform: translate(-50%, 20px); }
                        }
                        .custom-toast {
                            position: fixed;
                            top: 0;
                            left: 50%;
                            transform: translateX(-50%);
                            z-index: 9999;
                            background-color: #10B981;
                            color: white;
                            padding: 16px 32px;
                            border-radius: 8px;
                            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                            font-weight: bold;
                            display: flex;
                            align-items: center;
                            gap: 12px;
                            animation: slideInBounce 0.5s ease-out forwards;
                        }
                    `}</style>
                    <div className="custom-toast">
                        <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-base tracking-wide">{successMessage}</span>
                    </div>
                </>
            )}

            <div className="space-y-6">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">職務経歴の編集</h1>
                    <a 
                        href={`/profile?user_id=${target_user_id}`} 
                        className="text-sm text-gray-500 hover:text-gray-700 font-bold"
                    >
                        ← 編集せずにプロフィールに戻る
                    </a>
                </div>

                {data.careers.map((career, index) => (
                    <details key={index} className="mb-4 border border-gray-300 rounded-lg overflow-hidden bg-white" open>
                        <summary className="p-4 bg-gray-100 font-bold cursor-pointer hover:bg-gray-200 select-none flex justify-between items-center">
                            <span>
                                {career.period || "期間未設定"} - {(career.business_content || "").substring(0, 20)}{ (career.business_content || "").length > 20 ? '...' : '' || "業務内容未設定"}
                            </span>
                        </summary>
                        
                        <div className="p-4 space-y-4">
                            {/* 期間 */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">期間</label>
                                <input 
                                    type="text"
                                    value={career.period || ''}
                                    onChange={(e) => updateCareer(index, 'period', e.target.value)}
                                    className="w-full border rounded p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                    placeholder="例: 2022/04 - 2025/12"
                                />
                            </div>

                            {/* 業務内容 */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">業務内容</label>
                                <textarea 
                                    value={career.business_content || ''}
                                    onChange={(e) => updateCareer(index, 'business_content', e.target.value)}
                                    maxLength={1000}
                                    rows={6}
                                    className="w-full border rounded p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-sans"
                                    placeholder="【業務内容】&#10;・社内基幹システムの刷新、ECサイトの構築&#10;・要件定義から基本設計、製造、テストまでを担当"
                                />
                                <div className="text-right text-xs text-gray-500 mt-1 font-mono">
                                    <span className={(career.business_content || '').length >= 1000 ? "text-red-500 font-bold" : ""}>
                                        {(career.business_content || '').length}
                                    </span> / 1000 文字
                                </div>
                            </div>

                            {/* 担当フェーズ・役割 */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">担当フェーズ・役割</label>
                                <input 
                                    type="text"
                                    value={career.phase_role || ''}
                                    onChange={(e) => updateCareer(index, 'phase_role', e.target.value)}
                                    className="w-full border rounded p-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                    placeholder="例: 要件定義からリリースまで、サブリーダー"
                                />
                            </div>

                            {/* 作業項目 */}
                            <div className="border border-gray-200 rounded-md">
                                <details className="group">
                                    <summary className="p-3 bg-gray-50 font-bold text-sm cursor-pointer hover:bg-gray-100 flex justify-between items-center select-none">
                                        <span>作業項目 を選択 ({(career.work_items || []).length}件選択中)</span>
                                        <span className="text-xs text-gray-400 group-open:hidden">クリックで展開</span>
                                        <span className="text-xs text-gray-400 hidden group-open:block">クリックで折りたたむ</span>
                                    </summary>
                                    <div className="p-4 grid grid-cols-3 gap-2 bg-white border-t border-gray-200">
                                        {workItems.map(item => (
                                            <label key={item} className="flex items-center gap-2 text-sm p-1 hover:bg-gray-50 rounded cursor-pointer">
                                                <input 
                                                    type="checkbox" 
                                                    checked={(career.work_items || []).includes(item)} 
                                                    onChange={() => toggleArrayField(index, 'work_items', item)} 
                                                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                                />
                                                <span className="text-gray-700">{item}</span>
                                            </label>
                                        ))}
                                    </div>
                                </details>
                            </div>

                            {/* 使用ツール・言語・OS/DB */}
                            <div className="space-y-2">
                                <label className="block text-sm font-bold text-gray-700">使用ツール・言語・OS/DB</label>
                                
                                {Object.keys(groupedSkills).map(categoryName => {
                                    const categorySkills = groupedSkills[categoryName];
                                    const selectedCount = categorySkills.filter(skill => (career.skill_ids || []).includes(skill.id)).length;

                                    return (
                                        <div key={categoryName} className="border border-gray-200 rounded-md ml-2">
                                            <details className="group">
                                                <summary className="p-2.5 bg-slate-50 font-medium text-xs cursor-pointer hover:bg-slate-100 flex justify-between items-center select-none">
                                                    <span className="text-gray-800 font-bold">{categoryName} ({selectedCount}件選択中)</span>
                                                    <span className="text-xs text-gray-400 group-open:hidden">開く</span>
                                                    <span className="text-xs text-gray-400 hidden group-open:block">閉じる</span>
                                                </summary>
                                                <div className="p-3 grid grid-cols-2 gap-2 bg-white border-t border-gray-200">
                                                    {categorySkills.map(skill => (
                                                        <label key={skill.id} className="flex items-center gap-2 text-sm p-1 hover:bg-gray-50 rounded cursor-pointer">
                                                            <input 
                                                                type="checkbox" 
                                                                checked={(career.skill_ids || []).includes(skill.id)} 
                                                                onChange={() => toggleArrayField(index, 'skill_ids', skill.id)} 
                                                                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                                            />
                                                            <span className="text-gray-700">{skill.skill_name}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </details>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* 削除ボタン */}
                            <div className="pt-4 border-t text-right">
                                <button 
                                    type="button" 
                                    onClick={() => removeCareer(index)} 
                                    className="text-red-600 font-bold hover:underline text-sm"
                                >
                                    この経歴を削除する
                                </button>
                            </div>
                        </div>
                    </details>
                ))}

                {/* アクションボタン */}
                <div className="mt-6 space-y-4">
                    <button 
                        type="button" 
                        onClick={addCareer} 
                        className="w-full py-2 border-2 border-dashed border-indigo-300 text-indigo-600 font-bold hover:bg-indigo-50 rounded-lg transition"
                    >
                        + 経歴を追加する
                    </button>
                    
                    <button 
                        type="button" 
                        onClick={handleSubmit} 
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed" 
                        disabled={processing}
                    >
                        {processing ? '保存中...' : '保存する'}
                    </button>
                </div>
            </div>
        </div>
    );
}