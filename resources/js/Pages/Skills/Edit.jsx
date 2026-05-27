// resources/js/Pages/Skills/Edit.jsx

import React from 'react';
import { useForm, Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';

export default function Edit({ auth, existingSkills }) {
    // subcategory を含む初期値設定
    const initialSkills = existingSkills && existingSkills.length > 0
        ? existingSkills.map(s => ({
            category: s.category || '',
            subcategory: s.subcategory || '',
            skill_name: s.skill_name || '',
            level: s.level || 3,
            years: s.years || '1-5',
        }))
        : [{ category: '', subcategory: '', skill_name: '', level: 3, years: '1-5' }];

    const { data, setData, post, processing, errors } = useForm({
        skills: initialSkills,
    });

    const addSkill = () => {
        setData('skills', [
            ...data.skills,
            { category: '', subcategory: '', skill_name: '', level: 3, years: '1-5' }
        ]);
    };

    const removeSkill = (index) => {
        const newRows = [...data.skills];
        newRows.splice(index, 1);
        setData('skills', newRows);
    };

    const handleChange = (index, field, value) => {
        const newRows = [...data.skills];
        newRows[index][field] = value;
        setData('skills', newRows);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('skills.store'), {
            onSuccess: () => alert('スキル情報を保存しました！'),
        });
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <Head title="ITスキル登録" />

            {/* ヘッダーエリア */}
            <div className="max-w-5xl mx-auto mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">ITスキルの登録</h1>
                    <p className="text-sm text-gray-600">ITスキルを登録してください。</p>
                </div>
                <Link 
                    href={route('profile.index')} 
                    className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 transition shadow-sm"
                >
                    ← プロフィール画面に戻る
                </Link>
            </div>

            <div className="max-w-6xl mx-auto bg-white p-8 shadow rounded-lg">
                <form onSubmit={submit}>
                    <div className="space-y-4">
                        {data.skills.map((skill, index) => (
                            <div key={index} className="flex gap-3 items-end border-b pb-4">
                                <div className="w-1/4">
                                    <label className="block text-xs text-gray-500">カテゴリ</label>
                                    <input
                                        type="text"
                                        placeholder="例：Microsoft製品"
                                        value={skill.category}
                                        onChange={(e) => handleChange(index, 'category', e.target.value)}
                                        className="w-full border-gray-300 rounded-md shadow-sm text-sm"
                                        required
                                    />
                                </div>

                                <div className="w-1/4">
                                    <label className="block text-xs text-gray-500">サブカテゴリ</label>
                                    <input
                                        type="text"
                                        placeholder="例：Officeソフト"
                                        value={skill.subcategory}
                                        onChange={(e) => handleChange(index, 'subcategory', e.target.value)}
                                        className="w-full border-gray-300 rounded-md shadow-sm text-sm"
                                        required
                                    />
                                </div>

                                <div className="w-1/4">
                                    <label className="block text-xs text-gray-500">スキル名</label>
                                    <input
                                        type="text"
                                        placeholder="例：Excel"
                                        value={skill.skill_name}
                                        onChange={(e) => handleChange(index, 'skill_name', e.target.value)}
                                        className="w-full border-gray-300 rounded-md shadow-sm text-sm"
                                        required
                                    />
                                </div>

                                <div className="w-24">
                                    <label className="block text-xs text-gray-500">レベル</label>
                                    <select
                                        value={skill.level}
                                        onChange={(e) => handleChange(index, 'level', e.target.value)}
                                        className="w-full border-gray-300 rounded-md shadow-sm text-sm"
                                    >
                                        {[1,2,3,4,5].map(v => <option key={v} value={v}>{v}</option>)}
                                    </select>
                                </div>

                                <div className="w-24">
                                    <label className="block text-xs text-gray-500">経験年数</label>
                                    <select
                                        value={skill.years}
                                        onChange={(e) => handleChange(index, 'years', e.target.value)}
                                        className="w-full border-gray-300 rounded-md shadow-sm text-sm"
                                    >
                                        <option value="0">0</option>
                                        <option value="<1">&lt;1</option>
                                        <option value="1-5">1-5</option>
                                        <option value="5+">5+</option>
                                    </select>
                                </div>

                                <button type="button" onClick={() => removeSkill(index)} className="mb-1 text-red-500 font-bold px-2">✕</button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex justify-between items-center border-t pt-6">
                        <button type="button" onClick={addSkill} className="bg-gray-800 text-white px-4 py-2 rounded text-sm">＋ 追加</button>
                        <button type="submit" disabled={processing} className="bg-indigo-600 text-white px-10 py-3 rounded-md font-bold shadow-md hover:bg-indigo-700">
                            保存して一覧へ戻る
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}