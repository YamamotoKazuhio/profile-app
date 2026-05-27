/* 
 * resources/js/Pages/Profile/Index.jsx 
*/

import React, { useEffect, useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Index({ auth, user, profile, groupedSkills, qualifications, careers, can_edit }) {
    const { post, errors } = useForm();
    
    // Laravelからのセッションメッセージ（flash.message）を監視するための設定
    const { flash } = usePage().props;
    const [flashMessage, setFlashMessage] = useState(null);

    // メッセージが届いたらセットし、3秒後に自動的に消去するタイマー
    useEffect(() => {
        if (flash && flash.message) {
            setFlashMessage(flash.message);

            const timer = setTimeout(() => {
                setFlashMessage(null);
            }, 3000); // 3000ms = 3秒

            return () => clearTimeout(timer);
        }
    }, [flash]);

    const handleLogout = (e) => {
        e.preventDefault();
        post(route('logout'));
    };

    const SectionHeader = ({ title, editRoute, canEdit, targetUser }) => (
        <div className="flex justify-between items-center border-b-2 border-indigo-500 pb-2 mb-4 mt-8">
            <h2 className="text-xl font-bold text-gray-800">{title}</h2>
            {canEdit && editRoute && (
                <Link 
                    href={route(editRoute, { user_id: targetUser.id })} 
                    className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-200 transition"
                >
                    [編集]
                </Link>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">
            <Head title="プロフィール詳細" />

            <div className="max-w-5xl mx-auto">
                {/* ヘッダーのナビゲーションバー */}
                <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm">
                    {/* 左側：戻るボタンやPDFダウンロード */}
                    <div className="flex items-center gap-4">
                        {auth.user.is_admin ? (
                            <>
                                <Link href={route('admin.dashboard')} className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1">
                                    <span>←</span> 管理者メニューへ戻る
                                </Link>
                                <a href={route('admin.profile.pdf', { user: user.id })} target="_blank" rel="noopener noreferrer" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition shadow-sm">
                                    PDFダウンロード
                                </a>
                            </>
                        ) : (
                            <span className="text-gray-400 font-bold">My Profile System</span>
                        )}
                    </div>
                    
                    {/* 右側：ユーザー操作系（操作ガイドをサインオフの前に配置・別タブ仕様） */}
                    <div className="flex items-center gap-3">
                        <a
                            href={route('profile.guide')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-indigo-50 hover:bg-indigo-100 text-indigo-600 px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
                        >
                            {/* 修正されたクリーンなSVGアイコン */}
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
                            </svg>
                            操作ガイド
                        </a>
                        
                        <button onClick={handleLogout} className="bg-gray-100 hover:bg-red-50 text-gray-600 hover:text-red-600 px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2">
                            サインオフ
                        </button>
                    </div>
                </div>

                {/* 職務経歴が保存された際に表示されるトースト通知メッセージバー */}
                {flashMessage && (
                    <div className="mb-6 p-4 bg-emerald-100 border-l-4 border-emerald-500 text-emerald-800 font-bold rounded-lg shadow-sm flex justify-between items-center transition-all duration-300 ease-in-out">
                        <div className="flex items-center gap-2">
                            <span className="text-lg">✨</span>
                            <span>{flashMessage}</span>
                        </div>
                        <button 
                            onClick={() => setFlashMessage(null)} 
                            className="text-emerald-600 hover:text-emerald-900 font-bold text-sm px-2"
                        >
                            ✕
                        </button>
                    </div>
                )}

                <h1 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
                    {auth.user.id === user.id ? 'My Profile' : `${user?.name || 'ユーザー'} のプロフィール`}
                </h1>

                {/* 基本情報 */}
                <div className="bg-white p-6 shadow rounded-xl mb-6">
                    <SectionHeader title="基本情報" editRoute="profile.edit-info" canEdit={can_edit} targetUser={user} />
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                        <div className="w-32 h-32 flex-shrink-0">
                            {profile?.photo_path ? (
                                <img src={`/storage/${profile.photo_path}`} className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg" alt="Profile" />
                            ) : (
                                <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300 text-xs text-center p-2">No Photo</div>
                            )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                            <div><p className="text-sm text-gray-500">氏名</p><p className="font-bold text-lg">{user?.name || '未登録'}</p></div>
                            <div><p className="text-sm text-gray-500">ふりがな</p><p className="text-gray-700">{user?.furigana || '-'}</p></div>
                            <div><p className="text-sm text-gray-500">社員番号</p><p className="text-gray-700 font-bold">{user?.employee_number || '-'}</p></div>
                            <div><p className="text-sm text-gray-500">所属</p><p className="text-gray-700 font-bold">{user?.department || '-'}</p></div>
                            <div><p className="text-sm text-gray-500">入社年月日</p><p className="text-gray-700 font-bold">{user?.joined_date || '-'}</p></div>
                            <div>
                                <p className="text-sm text-gray-500">区分</p>
                                <p className="text-gray-700">{profile?.location_type === 'overseas' ? '海外' : '国内'}</p>
                            </div>
                            <div className="md:col-span-2 border-t pt-2 mt-2">
                                <p className="text-sm text-gray-500">住所</p>
                                <p className="text-gray-700 font-bold">{profile?.location || '未登録'}</p>
                            </div>
                            <div className="md:col-span-2"><p className="text-sm text-gray-500">趣味・特技</p><p className="text-gray-700">{profile?.hobbies || '-'}</p></div>
                        </div>
                    </div>
                </div>

                {/* ITスキル */}
                <div className="bg-white p-6 shadow rounded-xl mb-6">
                    <SectionHeader title="ITスキル" editRoute="skills.edit" canEdit={can_edit} targetUser={user} />
                    {groupedSkills && Object.keys(groupedSkills).length > 0 ? (
                        Object.entries(groupedSkills).map(([category, skills]) => (
                            <div key={category} className="mb-8">
                                <h3 className="text-sm font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg mb-4 inline-block">{category}</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <tbody className="divide-y divide-gray-50">
                                            {skills.map((skill) => (
                                                <tr key={skill.id}>
                                                    <td className="py-3 font-semibold">{skill.skill_name}</td>
                                                    <td className="py-3">{skill.years}</td>
                                                    <td className="py-3">Lv.{skill.level}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ))
                    ) : <p className="text-gray-400 text-center py-4">登録なし</p>}
                </div>

                {/* 資格・免許 */}
                <div className="bg-white p-6 shadow rounded-xl mb-6">
                    <SectionHeader title="資格・免許" editRoute="profile.qualifications.select" canEdit={can_edit} targetUser={user} />
                    <div className="space-y-2">
                        {qualifications?.length > 0 ? (
                            qualifications.map((q, i) => (
                                <div key={i} className="flex justify-between border-b py-2"><span className="font-medium">{q.name}</span></div>
                            ))
                        ) : <p className="text-gray-400">登録なし</p>}
                    </div>
                </div>

                {/* 職務経歴 */}
                <div className="bg-white p-6 shadow rounded-xl mb-6">
                    <SectionHeader title="職務経歴" editRoute="profile.work-history.index" canEdit={can_edit} targetUser={user} />
                    {careers && careers.length > 0 ? (
                        <div className="space-y-6">
                            {careers.map((career) => (
                                <div key={career.id} className="border-b pb-5 last:border-none last:pb-0">
                                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3 mb-3">
                                        <h3 className="font-bold text-gray-800 text-base shrink-0 pt-0.5">
                                            {career.period || "期間未設定"}
                                        </h3>
                                        
                                        <div className="flex flex-wrap gap-2 items-center">
                                            {career.work_items && career.work_items.filter(item => item && item.trim() !== '').length > 0 && (
                                                <div className="flex flex-wrap gap-1">
                                                    {career.work_items.filter(item => item && item.trim() !== '').map((item, idx) => (
                                                        <span key={`work-${idx}`} className="text-xs bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded border border-indigo-100">
                                                            {item}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            {career.skills && career.skills.length > 0 && (
                                                <div className="flex flex-wrap gap-1">
                                                    {career.skills.map((skillName, idx) => (
                                                        <span key={`skill-${idx}`} className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded border border-emerald-100">
                                                            {skillName}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            {(!career.work_items || career.work_items.filter(item => item && item.trim() !== '').length === 0) && (!career.skills || career.skills.length === 0) && (
                                                <span className="text-xs text-gray-400 italic">技術要素の指定なし</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-gray-700 text-sm whitespace-pre-wrap leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-100">
                                            {career.business_content || "業務内容未登録"}
                                        </p>
                                        
                                        {career.phase_role && String(career.phase_role).trim() !== '' && String(career.phase_role) !== 'null' && (
                                            <div className="text-xs text-gray-600 flex items-center gap-2 pl-1">
                                                <span className="font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded shrink-0">
                                                    役割・フェーズ
                                                </span> 
                                                <span className="font-medium text-gray-700">{career.phase_role}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-400 text-center py-4">登録なし</p>
                    )}
                </div>

                {errors && Object.keys(errors).length > 0 && (
                    <div className="bg-red-100 text-red-700 p-4 rounded mb-4">
                        <ul>
                            {Object.keys(errors).map((key) => (
                                <li key={key}>{errors[key]}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}