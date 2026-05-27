/**
 * ユーザープロフィールの基本情報編集ページ
 * - 管理者は他人のプロフィールを編集可能
 * - 一般ユーザーは自分のプロフィールのみ編集可能
 * 
 * resources/js/Pages/Profile/EditInfo.jsx
 */
import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

// 引数で直接 target_user_id や profile を受け取ります
export default function EditInfo({ auth, profile, target_user_id }) {

    // 管理者かどうかを判定
    const isAdmin = auth.user.is_admin;

    // 入力制限がある項目の共通クラス
    const readonlyInputClass = "mt-1 block w-full bg-gray-100 border-gray-300 rounded-md shadow-sm cursor-not-allowed text-gray-500";
    const editableInputClass = "mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500";
    
    // useFormの初期値に、コントローラーから渡されたデータをセット
    const { data, setData, post, processing, errors } = useForm({
        target_user_id: target_user_id, // 管理者が他人を編集する際に必須
        name: profile.name || '',
        kana: profile.kana || profile.furigana || '',
        employee_number: profile.employee_number || '',
        department: profile.department || '',
        hired_date: profile.hired_date || '',
        location_type: profile.location_type || 'domestic',
        location: profile.location || '',
        hobbies: profile.hobbies || '',
        photo: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('送信データ:', data);
        // 基本情報更新用のルートへ送信
        // 写真を含む場合は post で送信する必要があります
        post(route('profile.update-info'), {
        onSuccess: () => alert('更新完了'), // 成功した時にアラートを出す設定
        onError: (errors) => console.log('バリデーションエラー:', errors), // エラーをコンソールに出す
    });
    };

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">
            <Head title="基本情報編集" />
            <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
                <h1 className="text-2xl font-bold mb-6">基本情報の編集</h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* 氏名：管理者の時のみ編集可能 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">氏名</label>
                        <input
                            type="text"
                            value={data.name}
                            readOnly={!isAdmin} // 管理者でなければ読み取り専用
                            onChange={e => setData('name', e.target.value)}
                            className={isAdmin ? editableInputClass : readonlyInputClass}
                        />
                        {!isAdmin && <p className="text-xs text-gray-400 mt-1">※氏名の変更は管理者に依頼してください</p>}
                        {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                    </div>

                    {/* ふりがな：管理者の時のみ編集可能 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">ふりがな</label>
                        <input
                            type="text"
                            value={data.kana}
                            readOnly={!isAdmin}
                            onChange={e => setData('kana', e.target.value)}
                            className={isAdmin ? editableInputClass : readonlyInputClass}   
                        />
                    </div>

                    {/* 社員番号：管理者の時のみ編集可能 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">社員番号</label>
                        <input
                            type="text"
                            value={data.employee_number}
                            readOnly={!isAdmin}
                            onChange={e => setData('employee_number', e.target.value)}
                            className={isAdmin ? editableInputClass : readonlyInputClass}
                        />
                        {errors.employee_number && <div className="text-red-500 text-xs mt-1">{errors.employee_number}</div>}
                    </div>
               
                    {/* 所属：管理者の時のみ編集可能 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">所属</label>
                        <input
                            type="text"
                            value={data.department}
                            readOnly={!isAdmin}
                            onChange={e => setData('department', e.target.value)}
                            className={isAdmin ? editableInputClass : readonlyInputClass}
                        />
                    </div>

                    {/* 入社年月日：管理者の時のみ編集可能 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">入社年月日</label>
                        <input
                            type="date"
                            value={data.hired_date}
                            readOnly={!isAdmin}
                            onChange={e => setData('hired_date', e.target.value)}
                            className={isAdmin ? editableInputClass : readonlyInputClass}
                        />
                        {errors.hired_date && <div className="text-red-500 text-xs mt-1">{errors.hired_date}</div>}
                    </div>

                    {/* 住所区分 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">住所区分</label>
                        <select
                            value={data.location_type}
                            onChange={e => setData('location_type', e.target.value)}
                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                        >
                            <option value="domestic">国内</option>
                            <option value="overseas">海外</option>
                        </select>
                    </div>

                    {/* 住所（条件付き表示） */}
                    {data.location_type === 'domestic' ? (
                        <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">都道府県・市区町村</label>
                                <input
                                    type="text"
                                    placeholder="例：群馬県前橋市"
                                    value={data.location}
                                    onChange={e => setData('location', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                />
                                <p className="text-xs text-gray-500 mt-1">※県と市までを入力してください</p>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <label className="block text-sm font-medium text-gray-700">海外住所 / 地域名</label>
                            <input
                                type="text"
                                placeholder="例：アメリカ ニューヨーク"
                                value={data.location}
                                onChange={e => setData('location', e.target.value)}
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                            />
                        </div>
                    )}
                    {errors.location && <div className="text-red-500 text-xs mt-1">{errors.location}</div>}

                    {/* 趣味・特技 */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">趣味・特技</label>
                        <textarea
                            value={data.hobbies}
                            onChange={e => setData('hobbies', e.target.value)}
                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                            rows="3"
                        />
                    </div>

                    {/* 写真アップロード */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">プロフィール写真</label>
                        <input
                            type="file"
                            onChange={e => setData('photo', e.target.files[0])}
                            className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                        />
                    </div>

                    <div className="flex justify-end gap-4 mt-8">
                        <Link
                            href={route('profile.index', { user_id: target_user_id })}
                            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
                        >
                            キャンセル
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
                        >
                            保存する
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}