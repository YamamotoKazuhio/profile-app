// resources/js/Pages/Profile/EditSkills.jsx

import React, { useState } from 'react';
import { useForm, Head, Link } from '@inertiajs/react';

// target_user_id を props に追加
export default function EditSkills({ auth, skillMasters, skillDetails, itQualifications, target_user_id }) {
    // スキルカテゴリの開閉管理
    const [openCategories, setOpenCategories] = useState([Object.keys(skillMasters)[0]]);
    // 資格カテゴリの開閉管理
    const [openQualCategories, setOpenQualCategories] = useState([]);

    const { data, setData, post, processing } = useForm({
        target_user_id: target_user_id, // ★これを追加：誰のスキルを保存するかを特定する
        skills: skillDetails 
    });

    const toggleCategory = (category, isQual = false) => {
        if (isQual) {
            setOpenQualCategories(prev => 
                prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
            );
        } else {
            setOpenCategories(prev => 
                prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
            );
        }
    };

    // 資格からスキルを反映
    const importFromQualification = (qual) => {
        const newData = { ...data.skills };
        const masterId = qual.id; 
        
        if (!newData[masterId]) {
            newData[masterId] = { 
                skill_master_id: masterId, 
                level: 3, 
                years: '1-5', 
                note: qual.name 
            };
            setData('skills', newData);
        }
    };

    const handleCheck = (master) => {
        const newData = { ...data.skills };
        if (newData[master.id]) {
            delete newData[master.id];
        } else {
            newData[master.id] = { skill_master_id: master.id, level: 3, years: '1-5', note: '' };
        }
        setData('skills', newData);
    };

    const updateDetail = (id, field, value) => {
        const newData = { ...data.skills };
        newData[id][field] = value;
        setData('skills', newData);
    };

    return (
        <div className="min-h-screen bg-gray-100 pb-20">
            <Head title="ITスキル登録" />
            
            <div className="sticky top-0 bg-white shadow-md p-4 z-10 flex justify-between items-center">
                <h1 className="text-xl font-bold text-indigo-900">ITスキル登録</h1>
                <div className="flex gap-4">
                    {/* ★キャンセル時の戻り先に対象者の user_id を付与 */}
                    <Link 
                        href={route('profile.index', { user_id: target_user_id })} 
                        className="px-4 py-2 text-gray-600"
                    >
                        キャンセル
                    </Link>
                    <button 
                        onClick={() => post(route('skills.update'))}
                        disabled={processing}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700"
                    >
                        {processing ? '保存中...' : 'スキルを保存する'}
                    </button>
                </div>
            </div>
            
            <div className="max-w-6xl mx-auto p-4 space-y-8">
                <p className="text-gray-700">以下よりスキルを選択してください：</p>
                
                {Object.entries(skillMasters).map(([category, subcategories]) => {
                    const isOpen = openCategories.includes(category);
                    return (
                        <div key={category} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                            <button 
                                onClick={() => toggleCategory(category)} 
                                className={`w-full p-4 flex justify-between items-center font-bold transition-colors ${isOpen ? 'bg-indigo-600 text-white' : 'bg-white text-indigo-900'}`}
                            >
                                {category} <span>{isOpen ? '−' : '＋'}</span>
                            </button>
                            {isOpen && (
                                <div className="p-4 bg-white">
                                    {Object.entries(subcategories).map(([sub, skills]) => (
                                        <div key={sub} className="mb-8 last:mb-0">
                                            <h3 className="font-bold text-indigo-700 mb-3 border-b pb-1">{sub}</h3>
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-sm">
                                                    <thead>
                                                        <tr className="bg-gray-50 text-gray-600 border-b">
                                                            <th className="p-2 w-12">選</th>
                                                            <th className="p-2 text-left">スキル名</th>
                                                            <th className="p-2 w-32">経験年数</th>
                                                            <th className="p-2 w-32">習熟度</th>
                                                            <th className="p-2">備考</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-gray-100">
                                                        {skills.map(master => (
                                                            <tr key={master.id} className={data.skills[master.id] ? 'bg-indigo-50/50' : 'hover:bg-gray-50'}>
                                                                <td className="p-2 text-center">
                                                                    <input 
                                                                        type="checkbox" 
                                                                        className="rounded text-indigo-600 focus:ring-indigo-500"
                                                                        checked={!!data.skills[master.id]} 
                                                                        onChange={() => handleCheck(master)} 
                                                                    />
                                                                </td>
                                                                <td className="p-2 font-medium">{master.skill_name}</td>
                                                                <td className="p-2">
                                                                    <select 
                                                                        disabled={!data.skills[master.id]} 
                                                                        value={data.skills[master.id]?.years || '1-5'} 
                                                                        onChange={e => updateDetail(master.id, 'years', e.target.value)} 
                                                                        className="text-xs w-full rounded border-gray-300 disabled:bg-gray-100"
                                                                    >
                                                                        <option value="<1">1年未満</option>
                                                                        <option value="1-5">1-5年</option>
                                                                        <option value="5+">5年以上</option>
                                                                    </select>
                                                                </td>
                                                                <td className="p-2">
                                                                    <select 
                                                                        disabled={!data.skills[master.id]} 
                                                                        value={data.skills[master.id]?.level || '3'} 
                                                                        onChange={e => updateDetail(master.id, 'level', e.target.value)} 
                                                                        className="text-xs w-full rounded border-gray-300 disabled:bg-gray-100"
                                                                    >
                                                                        <option value="1">1-未経験</option>
                                                                        <option value="3">3-基礎</option>
                                                                        <option value="5">5-専門</option>
                                                                    </select>
                                                                </td>
                                                                <td className="p-2">
                                                                    <input 
                                                                        type="text" 
                                                                        disabled={!data.skills[master.id]} 
                                                                        value={data.skills[master.id]?.note || ''} 
                                                                        onChange={e => updateDetail(master.id, 'note', e.target.value)} 
                                                                        className="text-xs w-full rounded border-gray-300 disabled:bg-gray-100" 
                                                                        placeholder="補足情報（任意）"
                                                                    />
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}