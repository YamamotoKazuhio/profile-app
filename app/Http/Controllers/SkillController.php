<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\SkillMaster;
use App\Models\UserSkill;
use App\Models\ItQualification;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class SkillController extends Controller
{
    /**
     * ITスキル登録・編集画面の表示
     */
    public function edit(Request $request)
    {
        // 1. クエリパラメータ user_id を取得（なければログイン中の自分）
        $targetUserId = $request->query('user_id', auth()->id());

        // 管理者でないのに他人のIDを指定した場合は、自分のIDに強制変更（セキュリティ）
        if (!auth()->user()->is_admin && $targetUserId != auth()->id()) {
            $targetUserId = auth()->id();
        }

        $user = User::findOrFail($targetUserId);

        return Inertia::render('Profile/EditSkills', [
            // 保存時に使用する対象ユーザーID
            'target_user_id' => $user->id,
            
            // 既存のスキルマスタ
            'skillMasters' => SkillMaster::orderBy('display_order')->get()->groupBy(['category', 'subcategory']),
            
            // IT資格マスタをカテゴリでグループ化して取得
            'itQualifications' => ItQualification::all()->groupBy('category'),
            
            // 対象ユーザーの登録済みスキルデータ
            'userSkills' => $user->skills()->pluck('skill_master_id')->toArray(),
            'skillDetails' => $user->skills->keyBy('skill_master_id')
        ]);
    }

    /**
     * スキルの更新処理
     */
    public function update(Request $request)
    {
        $request->validate([
            'target_user_id' => 'required|exists:users,id',
            'skills' => 'present|array',
        ]);

        // 操作対象のユーザーを取得
        $targetUserId = $request->input('target_user_id');
        $user = User::findOrFail($targetUserId);

        // 権限チェック（管理者または本人以外は拒否）
        if (!auth()->user()->is_admin && $user->id != auth()->id()) {
            return back()->withErrors(['error' => '権限がありません。']);
        }

        DB::transaction(function () use ($user, $request) {
            // 1. そのユーザーのスキルを一旦削除（再登録スタイル）
            $user->skills()->delete();

            // 2. 画面でチェックが入っているスキルをループして保存
            foreach ($request->skills as $skillId => $detail) {
                // $detail が配列であることを確認（React側のデータ構造に合わせる）
                if (!isset($detail['level'])) continue;

                $master = SkillMaster::find($skillId);

                if ($master) {
                    $user->skills()->create([
                        'skill_master_id' => $master->id,
                        'category'        => $master->category,
                        'subcategory'     => $master->subcategory,
                        'skill_name'      => $master->skill_name,
                        'level'           => $detail['level'],
                        'years'           => $detail['years'] ?? '1-5',
                        'note'            => $detail['note'] ?? '',
                    ]);
                }
            }
        });

        // 保存完了後、対象ユーザーのプロフィール画面へ戻る（user_idを維持）
        return redirect()->route('profile.index', ['user_id' => $user->id])
            ->with('message', 'スキル情報を更新しました。');
    }

    /**
     * 古いstoreメソッドはupdateに統合されたため、
     * もしルーティングで使用していない場合は削除して問題ありません。
     */
}