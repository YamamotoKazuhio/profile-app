<?php

/**
 * ユーザープロフィールのIT資格編集用コントローラー
 * ユーザーが自分のプロフィールにIT資格を登録・編集できるようにするためのコントローラー
 * ユーザーは資格の種類（カテゴリ）ごとに複数の資格を選択できるようにする
 * App\Http\Controllers\Profile\ItQualificationController.php
 */

namespace App\Http\Controllers\Profile;

use App\Http\Controllers\Controller;
use App\Models\ItQualification;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ItQualificationController extends Controller
{
    public function edit(Request $request)
    {
        $targetUserId = $request->query('user_id', auth()->id());

        if (!auth()->user()->is_admin && $targetUserId != auth()->id()) {
            $targetUserId = auth()->id();
        }

        $user = User::findOrFail($targetUserId);

        return Inertia::render('Profile/Qualifications/EditItQualifications', [
            'target_user_id' => $user->id,
            'masters' => ItQualification::all()->groupBy('category'),
            'userQualifications' => $user->itQualifications()->pluck('it_qualification_id')->toArray()
        ]);
    }

    public function update(Request $request)
    {
        $request->validate([
            'target_user_id' => 'required|exists:users,id',
            'qualification_ids' => 'present|array'
        ]);

        $user = User::findOrFail($request->target_user_id);

        if (!auth()->user()->is_admin && $user->id != auth()->id()) {
            abort(403);
        }

        $user->itQualifications()->sync($request->qualification_ids);
        
        return redirect()->route('profile.index', ['user_id' => $user->id])
            ->with('message', 'IT資格を更新しました。');
    }
}