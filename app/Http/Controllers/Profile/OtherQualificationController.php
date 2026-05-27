<?php

/**
 * ユーザープロフィールのその他資格編集用コントローラー
 * ユーザーが自分のプロフィールにその他の資格を登録・編集できるようにするためのコントローラー
 * ユーザーは資格の種類（カテゴリ）ごとに複数の資格を選択できるようにする
 * App\Http\Controllers\Profile\OtherQualificationController.php
 */

namespace App\Http\Controllers\Profile;

use App\Http\Controllers\Controller;
use App\Models\OtherQualification;
use App\Models\User; // 追加
use Illuminate\Http\Request;
use Inertia\Inertia;

class OtherQualificationController extends Controller
{
    public function edit(Request $request)
    {
        // 1. 対象のユーザーIDを特定
        $targetUserId = $request->query('user_id', auth()->id());

        // 権限チェック
        if (!auth()->user()->is_admin && $targetUserId != auth()->id()) {
            $targetUserId = auth()->id();
        }

        $user = User::findOrFail($targetUserId);

        return Inertia::render('Profile/Qualifications/EditOtherQualifications', [
            'target_user_id' => $user->id,
            'masters' => OtherQualification::all()->groupBy('category'),
            'userQualifications' => $user->otherQualifications()->pluck('other_qualification_id')->toArray()
        ]);
    }

    public function update(Request $request)
    {
        $request->validate([
            'target_user_id' => 'required|exists:users,id',
            'qualification_ids' => 'present|array'
        ]);

        $user = User::findOrFail($request->target_user_id);

        // 権限チェック
        if (!auth()->user()->is_admin && $user->id != auth()->id()) {
            return back()->withErrors(['error' => '権限がありません。']);
        }

        // 同期処理
        $user->otherQualifications()->sync($request->qualification_ids);
        
        // 保存後、対象ユーザーのプロフィール画面へリダイレクト
        return redirect()->route('profile.index', ['user_id' => $user->id])
            ->with('message', 'その他の資格を更新しました。');
    }

    /**
     * 新しい資格をマスタに追加
     */
    public function addMaster(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|max:255',
        ]);

        // 重複チェック（完全に一致する場合）
        $exists = OtherQualification::where('name', $request->name)->first();
        if ($exists) {
            return back()->withErrors(['name' => 'この資格は既に登録されています。']);
        }

        $newQual = OtherQualification::create([
            'name' => $request->name,
            'category' => $request->category,
        ]);

        return back()->with('message', '新しい資格を追加しました。');
    }
}