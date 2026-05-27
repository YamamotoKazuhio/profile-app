// resources/js/Pages/Careers/Edit.jsx

import React from 'react';
import { useForm, Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';

export default function Edit({ auth, existingCareers }) {
    // データベースのカラム名に合わせた初期値設定
    const initialCareers = existingCareers && existingCareers.length > 0
        ? existingCareers.map(c => ({
            company: c.company || '',
            period_start: c.period_start || '',
            period_end: c.period_end || '',
            project_name: c.project_name || '',
            position: c.position || '',
            responsibilities: c.responsibilities || '',
            phase: c.phase || '',
            team_size_role: c.team_size_role || '',
            achievements: c.achievements || '',
        }))
        : [{
            company: '',
            period_start: '',
            period_end: '',
            project_name: '',
            position: '',
            responsibilities: '',
            phase: '',
            team_size_role: '',
            achievements: '',
        }];

    const { data, setData, post, processing, errors } = useForm({
        careers: initialCareers,
    });

    const addField = () => {
        setData('careers', [
            ...data.careers,
            {
                company: '',
                period_start: '',
                period_end: '',
                project_name: '',
                position: '',
                responsibilities: '',
                phase: '',
                team_size_role: '',
                achievements: '',
            }
        ]);
    };

    const removeField = (index) => {
        const newRows = [...data.careers];
        newRows.splice(index, 1);
        setData('careers', newRows);
    };

    const handleChange = (index, field, value) => {
        const newRows = [...data.careers];
        newRows[index][field] = value;
        setData('careers', newRows);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('careers.store'), {
            onSuccess: () => alert('職務経歴を保存しました！'),
        });
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <Head title="職務経歴登録" />

            {/* ヘッダーエリア */}
            <div className="max-w-5xl mx-auto mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">職務経歴の登録</h1>
                        <p className="text-sm text-gray-600">職務経歴を登録してください。</p>
                </div>
                <Link 
                    href={route('profile.index')} 
                    className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50 transition shadow-sm">
                        ← プロフィール画面に戻る
                </Link>
            </div>
            
            <div className="max-w-6xl mx-auto bg-white p-8 shadow rounded-lg">
                <form onSubmit={submit}>
                    <div className="space-y-10">
                        {data.careers.map((career, index) => (
                            <div key={index} className="relative border-2 border-indigo-50 p-6 rounded-xl bg-gray-50/50 shadow-sm">
                                <button 
                                    type="button" 
                                    onClick={() => removeField(index)}
                                    className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-xl font-bold"
                                    title="この経歴を削除"
                                >
                                    ✕
                                </button>

                                {/* 会社名・期間 */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                                    <div className="md:col-span-1">
                                        <label className="block text-xs font-bold text-indigo-600 mb-1">会社名 / 所属</label>
                                        <input type="text" placeholder="例：株式会社エンジニア" value={career.company} onChange={(e) => handleChange(index, 'company', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-indigo-600 mb-1">開始年月</label>
                                        <input type="month" value={career.period_start} onChange={(e) => handleChange(index, 'period_start', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-indigo-600 mb-1">終了年月（空欄で継続中）</label>
                                        <input type="month" value={career.period_end} onChange={(e) => handleChange(index, 'period_end', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm text-sm" />
                                    </div>
                                </div>

                                {/* プロジェクト・役割・体制 */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                                    <div className="md:col-span-1">
                                        <label className="block text-xs font-bold text-indigo-600 mb-1">プロジェクト名</label>
                                        <input type="text" placeholder="例：勤怠管理システム改修" value={career.project_name} onChange={(e) => handleChange(index, 'project_name', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-indigo-600 mb-1">役割 / 役職</label>
                                        <input type="text" placeholder="例：PM、上級SE" value={career.position} onChange={(e) => handleChange(index, 'position', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm text-sm" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-indigo-600 mb-1">体制・規模</label>
                                        <input type="text" placeholder="例：5名、メンバー" value={career.team_size_role} onChange={(e) => handleChange(index, 'team_size_role', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm text-sm" />
                                    </div>
                                </div>

                                {/* 担当工程 */}
                                <div className="mb-6">
                                    <label className="block text-xs font-bold text-indigo-600 mb-1">担当工程</label>
                                    <input type="text" placeholder="例：基本設計、詳細設計、実装、テスト" value={career.phase} onChange={(e) => handleChange(index, 'phase', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm text-sm" />
                                </div>

                                {/* 業務内容と実績 */}
                                <div className="grid grid-cols-1 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-indigo-600 mb-1">業務内容（環境・ツール等）</label>
                                        <textarea rows="3" placeholder="使用した言語やDB、具体的な作業内容" value={career.responsibilities} onChange={(e) => handleChange(index, 'responsibilities', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm text-sm"></textarea>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-indigo-600 mb-1">主要な実績 / 工夫した点</label>
                                        <textarea rows="3" placeholder="成果や評価されたポイント" value={career.achievements} onChange={(e) => handleChange(index, 'achievements', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm text-sm"></textarea>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex justify-between items-center border-t pt-8">
                        <button type="button" onClick={addField} className="bg-gray-800 text-white px-6 py-2 rounded shadow hover:bg-gray-700 transition text-sm font-bold">
                            ＋ 職務経歴を追加
                        </button>

                        <button type="submit" disabled={processing} className="bg-indigo-600 text-white px-10 py-3 rounded-md font-bold hover:bg-indigo-700 shadow-md transition">
                            {processing ? '保存中...' : '職務経歴を一括保存する'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}