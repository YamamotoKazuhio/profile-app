<?php

/**
 * 
 * ユーザープロフィールの閲覧・分析用とユーザーアカウント管理用の両方を担うコントローラー。
 * - profileIndex(): ユーザープロフィールの一覧表示（閲覧・分析用）
 * - index(), create(), store(), edit(), update(), destroy(): ユーーアカウントの管理（登録・編集・削除用）  
 * app/Http/Controllers/Admin/UserManagementController.php
 */

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;

class UserManagementController extends Controller
{
    /**
     * 【1】ユーザープロフィール一覧 (閲覧・分析用)
     * URL: /admin/users-profile
     */
    public function profileIndex()
    {
        return Inertia::render('Admin/UserManage/ProfileList', [
            'users' => User::with(['profile'])
                //->withCount(['skills', 'qualifications', 'careers'])
                ->withCount(['skills', 'itQualifications', 'driveLicenses', 'otherQualifications', 'careers'])
                ->orderBy('id', 'desc')
                ->get()
        ]);
    }

    /**
     * 【2】ユーザーアカウント管理一覧 (登録・編集・削除用)
     * URL: /admin/manage-users
     */
    public function index()
    {
        return Inertia::render('Admin/UserManage/AccountList', [
            'users' => User::orderBy('id', 'desc')->get()
        ]);
    }

    /**
     * ユーザー新規登録画面
     */
    public function create()
    {
        return Inertia::render('Admin/UserManage/Create');
    }

    /**
     * ユーザー新規登録処理
     */
    public function store(Request $request)
    {
        $request->validate([
            'name'            => 'required|string|max:255',
            'email'           => 'required|string|lowercase|email|max:255|unique:'.User::class,
            'password'        => ['required', 'confirmed', Rules\Password::defaults()],
            'is_admin'        => 'required|boolean',
            'full_name'       => 'required|string|max:255',
            'furigana'        => 'required|string|max:255',
            'employee_number' => 'required|string|unique:users,employee_number',
            'department'      => 'required|string|max:255',
            'joined_date'     => 'required|date',
        ]);

        User::create([
            'name'            => $request->name,
            'email'           => $request->email,
            'password'        => Hash::make($request->password),
            'is_admin'        => $request->is_admin,
            'full_name'       => $request->full_name,
            'furigana'        => $request->furigana,
            'employee_number' => $request->employee_number,
            'department'      => $request->department,
            'joined_date'     => $request->joined_date,
        ]);

        return redirect()->route('admin.manage-users.index')
            ->with('message', 'ユーザーを新規登録しました。');
    }

    /**
     * ユーザー編集画面
     */
    public function edit(User $user)
    {
        return Inertia::render('Admin/UserManage/Edit', [
            'user' => $user
        ]);
    }

    /**
     * ユーザー更新処理
     */
    public function update(Request $request, User $user)
    {
        // 自分自身の権限変更チェック
        if (auth()->id() === $user->id && $request->has('is_admin')) {
            return redirect()->back()->with('error', '自分自身の権限は変更できません。');
        }

        // 一覧画面からのクイック権限変更（Toggle）対応
        if ($request->has('toggle_admin')) {
            $user->is_admin = !$user->is_admin;
            $user->save();
            return redirect()->back()->with('message', $user->name . ' さんの権限を更新しました。');
        }

        // 通常の編集フォーム保存
        $request->validate([
            'name'            => 'required|string|max:255',
            'email'           => 'required|string|lowercase|email|max:255|unique:users,email,'.$user->id,
            'is_admin'        => 'required|boolean',
            'password'        => ['nullable', 'confirmed', Rules\Password::defaults()],
            'full_name'       => 'required|string|max:255',
            'furigana'        => 'required|string|max:255',
            'employee_number' => 'required|string|unique:users,employee_number,'.$user->id,
            'department'      => 'required|string|max:255',
            'joined_date'     => 'required|date',
        ]);

        $user->fill($request->only([
            'name', 'email', 'is_admin', 'full_name', 'furigana', 
            'employee_number', 'department', 'joined_date'
        ]));

        if ($request->filled('password')) {
            $user->password = Hash::make($request->password);
        }

        $user->save();

        return redirect()->route('admin.manage-users.index')
            ->with('message', 'ユーザー情報を更新しました。');
    }

    /**
     * ユーザー削除処理
     */
    public function destroy(User $user)
    {
        if ($user->id === auth()->id()) {
            return back()->with('error', '自分自身を削除することはできません。');
        }

        $user->delete();
        return redirect()->route('admin.manage-users.index')
            ->with('message', 'ユーザーを削除しました。');
    }
}