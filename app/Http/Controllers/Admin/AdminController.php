<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function userIndex()
    {
        // 管理者権限チェック（本来はMiddlewareで行うのが理想的）
        if (!auth()->user()->is_admin) {
            abort(403, '管理者権限がありません。');
        }

        // 全ユーザーと、それぞれの関連データ数を取得
        $users = User::withCount(['skills', 'qualifications', 'careers'])
            ->with('profile')
            ->get();

        return Inertia::render('Admin/UserIndex', [
            'users' => $users
        ]);
    }

    public function showUser(User $user)
    {
        // 指定されたユーザーの関連データを読み込む
        $user->load(['profile', 'skills', 'qualifications', 'careers']);

        return Inertia::render('Profile/Index', [
            'profile' => $user->profile,
            'skills' => $user->skills,
            'qualifications' => $user->qualifications,
            'careers' => $user->careers()->orderBy('period_start', 'desc')->get(),
            'isReadOnly' => true, // 管理者が見ているときは編集ボタンを隠すためのフラグ（任意）
        ]);
    }

    //管理者用トップページ
    public function index()
    {
        return Inertia::render('Admin/Dashboard');
    }
}
