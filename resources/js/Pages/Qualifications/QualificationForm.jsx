// resources/js/Pages/Qualifications/QualificationForm.jsx
import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';

export default function QualificationForm({ masters, initialData = null, onSuccess }) {
    const { data, setData, post, patch, processing, reset, errors } = useForm({
        qualification_master_id: initialData?.qualification_master_id || '',
        acquisition_date: initialData?.acquisition_date || '',
        note: initialData?.note || '',
    });

    // 編集対象のデータが変わった時にフォームをリセット・反映する
    useEffect(() => {
        if (initialData) {
            setData({
                qualification_master_id: initialData.qualification_master_id || '',
                acquisition_date: initialData.acquisition_date || '',
                note: initialData.note || '',
            });
        }
    }, [initialData]);

    const submit = (e) => {
        e.preventDefault();
        
        const options = {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                if (onSuccess) onSuccess(); // モーダルを閉じる等の処理を実行
            }
        };

        if (initialData) {
            // 更新処理 (PATCH)
            patch(route('qualifications.update', initialData.id), options);
        } else {
            // 新規登録処理 (POST)
            post(route('qualifications.store'), options);
        }
    };

    return (
        <form onSubmit={submit} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">資格名</label>
                <select 
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                    value={data.qualification_master_id}
                    onChange={e => setData('qualification_master_id', e.target.value)}
                    required
                >
                    <option value="">選択してください</option>
                    {Object.entries(masters).map(([category, items]) => (
                        <optgroup key={category} label={category}>
                            {items.map(item => (
                                <option key={item.id} value={item.id}>{item.name}</option>
                            ))}
                        </optgroup>
                    ))}
                </select>
                {errors.qualification_master_id && <p className="text-red-500 text-xs mt-1">{errors.qualification_master_id}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">取得年月日</label>
                <input 
                    type="date" 
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                    value={data.acquisition_date}
                    onChange={e => setData('acquisition_date', e.target.value)}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">備考</label>
                <textarea 
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                    rows="2"
                    value={data.note}
                    onChange={e => setData('note', e.target.value)}
                />
            </div>
            
            <button 
                type="submit" 
                disabled={processing}
                className={`w-full py-2 px-4 rounded text-white ${processing ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}
            >
                {processing ? '保存中...' : (initialData ? '更新する' : '登録する')}
            </button>
        </form>
    );
}