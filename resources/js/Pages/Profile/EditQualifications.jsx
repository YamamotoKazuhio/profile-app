/* 
resources/js/Pages/Profile/EditQualifications.jsx

このコードでは、以下の機能を実装しています。
 1.アコーディオン形式: 「自動車免許」「IT資格」「その他」を個別に開閉可能。
 2.自動車免許特有の機能: 自動車免許（driver_license）にチェックを入れた場合のみ、「取得日」に加えて「有効期限」の入力欄を表示。
 3.動的なマスタ対応: 管理者が QualificationMaster で追加した項目が自動的に各カテゴリに分類されて表示されます。
*/

import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

export default function EditQualifications({ auth, masters, userQualifications }) {
    // masters は type ('driver_license', 'it_qualification', 'other') ごとにグループ化されている想定
    
    // 初期データの構築（既存の登録データがある場合はそれをセット）
    const initialItems = {};
    if (userQualifications) {
        Object.values(userQualifications).forEach(q => {
            initialItems[q.qualification_master_id] = {
                qualification_master_id: q.qualification_master_id,
                name: q.name,
                acquisition_date: q.acquisition_date || '',
                expiry_date: q.expiry_date || '', // 有効期限
            };
        });
    }

    const { data, setData, post, processing } = useForm({
        items: initialItems
    });

    // アコーディオンの開閉状態
    const [openSections, setOpenSections] = useState(['driver_license']);

    const toggleSection = (section) => {
        setOpenSections(prev =>
            prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
        );
    };

    // チェックボックスの切り替え
    const handleCheck = (master) => {
        const newItems = { ...data.items };
        if (newItems[master.id]) {
            delete newItems[master.id];
        } else {
            newItems[master.id] = {
                qualification_master_id: master.id,
                name: master.name,
                acquisition_date: '',
                expiry_date: '',
            };
        }
        setData('items', newItems);
    };

    // 日付データの更新
    const handleDetailChange = (masterId, field, value) => {
        const newItems = { ...data.items };
        if (newItems[masterId]) {
            newItems[masterId][field] = value;
            setData('items', newItems);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('qualifications.store'));
    };

    // セクション描画用コンポーネント
    const QualificationSection = ({ type, title, icon, colorClass }) => {
        const sectionMasters = masters[type] || [];
        // categoryごとにグループ化
        const grouped = sectionMasters.reduce((acc, m) => {
            if (!acc[m.category]) acc[m.category] = [];
            acc[m.category].push(m);
            return acc;
        }, {});

        const isOpen = openSections.includes(type);

        return (
            <div className="mb-6 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection(type)}
                    className={`w-full flex justify-between items-center p-4 transition-colors ${isOpen ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800 hover:bg-gray-50'}`}
                >
                    <span className="text-lg font-bold flex items-center gap-2">
                        <span>{icon}</span> {title}
                    </span>
                    <span className="font-mono">{isOpen ? '▲' : '▼'}</span>
                </button>

                {isOpen && (
                    <div className="p-6 space-y-8">
                        {Object.entries(grouped).map(([category, items]) => (
                            <div key={category}>
                                <h3 className={`font-bold mb-4 pb-1 border-b-2 ${colorClass}`}>{category}</h3>
                                <div className="grid grid-cols-1 gap-4">
                                    {items.map(master => (
                                        <div key={master.id} className="p-4 rounded-lg border border-gray-100 bg-gray-50/50">
                                            <label className="flex items-center gap-3 cursor-pointer group">
                                                <input
                                                    type="checkbox"
                                                    className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                                    checked={!!data.items[master.id]}
                                                    onChange={() => handleCheck(master)}
                                                />
                                                <span className="font-bold text-gray-700 group-hover:text-indigo-600 transition-colors">
                                                    {master.name}
                                                </span>
                                            </label>

                                            {data.items[master.id] && (
                                                <div className="mt-4 ml-8 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn">
                                                    <div className="flex flex-col">
                                                        <label className="text-xs text-gray-500 mb-1">取得年月日</label>
                                                        <input
                                                            type="date"
                                                            className="rounded border-gray-300 text-sm focus:ring-indigo-500"
                                                            value={data.items[master.id].acquisition_date}
                                                            onChange={e => handleDetailChange(master.id, 'acquisition_date', e.target.value)}
                                                        />
                                                    </div>
                                                    {/* 自動車免許の場合のみ有効期限を表示 */}
                                                    {type === 'driver_license' && (
                                                        <div className="flex flex-col">
                                                            <label className="text-xs text-red-500 font-bold mb-1">免許有効期限</label>
                                                            <input
                                                                type="date"
                                                                className="rounded border-red-200 bg-red-50 text-sm focus:ring-red-500"
                                                                value={data.items[master.id].expiry_date}
                                                                onChange={e => handleDetailChange(master.id, 'expiry_date', e.target.value)}
                                                            />
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <Head title="資格・免許の編集" />
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-extrabold text-gray-900">資格・免許の登録</h1>
                    <Link href={route('profile.index')} className="text-sm text-gray-500 hover:text-indigo-600">
                        キャンセルして戻る
                    </Link>
                </div>

                <form onSubmit={submit}>
                    {/* カテゴリ別セクション */}
                    <QualificationSection 
                        type="driver_license" 
                        title="自動車免許" 
                        icon="🚗" 
                        colorClass="text-blue-700 border-blue-200" 
                    />

                    <QualificationSection 
                        type="it_qualification" 
                        title="ITスキル・資格" 
                        icon="💻" 
                        colorClass="text-indigo-700 border-indigo-200" 
                    />

                    <QualificationSection 
                        type="other" 
                        title="その他の資格・免許" 
                        icon="📜" 
                        colorClass="text-emerald-700 border-emerald-200" 
                    />

                    {/* 送信ボタン */}
                    <div className="mt-8 flex justify-end sticky bottom-8">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition-all disabled:opacity-50 flex items-center gap-2"
                        >
                            {processing ? '保存中...' : '設定を保存する'}
                            <span className="text-xl">→</span>
                        </button>
                    </div>
                </form>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out;
                }
            `}} />
        </div>
    );
}
