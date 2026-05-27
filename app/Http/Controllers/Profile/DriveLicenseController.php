<?php

/**
 * ユーザープロフィールの運転免許編集用コントローラー
 * ユーザーが自分のプロフィールに運転免許を登録・編集できるようにするためのコントローラー
 * ユーザーは免許の種類（カテゴリ）ごとに複数の免許を選択できるようにする
 * App\Http\Controllers\Profile\DriveLicenseController.php
 */
namespace App\Http\Controllers\Profile;

use App\Http\Controllers\Controller;
use App\Models\DriveLicense; 
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DriveLicenseController extends Controller
{
    public function edit(Request $request)
    {
        // 1. 対象のユーザーIDを特定
        $targetUserId = $request->query('user_id', auth()->id());

        // 管理者でないのに他人のIDを指定した場合は、自分のIDに強制変更
        if (!auth()->user()->is_admin && $targetUserId != auth()->id()) {
            $targetUserId = auth()->id();
        }

        $user = User::findOrFail($targetUserId);

        return Inertia::render('Profile/Qualifications/EditDriveLicenses', [
            'target_user_id' => $user->id, // これを React に渡す
            'masters' => DriveLicense::all()->groupBy('category'),
            'userLicenses' => $user->driveLicenses()->pluck('drive_license_id')->toArray()
        ]);
    }

    public function update(Request $request)
    {
        $request->validate([
            'target_user_id' => 'required|exists:users,id',
            'license_ids' => 'present|array'
        ]);

        $user = User::findOrFail($request->target_user_id);

        // 権限チェック
        if (!auth()->user()->is_admin && $user->id != auth()->id()) {
            return back()->withErrors(['error' => '権限がありません。']);
        }

        // 免許情報を同期
        $user->driveLicenses()->sync($request->license_ids);
        
        // 【重要】保存後、編集していたユーザーのIDを添えてプロフィール画面に戻る
        return redirect()->route('profile.index', ['user_id' => $user->id])
            ->with('message', '免許情報を更新しました。');
    }
}
