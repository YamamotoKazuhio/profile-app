<?php

/**
 * 職務経歴関連のコントローラー
 * - ユーザープロフィールの職務経歴を表示・保存するためのコントローラー
 * - 管理者がユーザープロフィールの職務経歴を編集できるようにするためのコントローラー
 * app/Http/Controllers/Profile/CareerController.php
 */

namespace App\Http\Controllers\Profile;

use App\Http\Controllers\Controller;
use App\Models\Career;
use App\Models\SkillMaster;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class CareerController extends Controller
{
    private const WORK_ITEMS = [
        '調査・分析', 'PJ管理', '企画設計', '要件定義', '基本設計',
        '詳細設計', 'プログラミング', 'インフラ構築', '生産技術',
        'テスト・評価', '品質保証・管理', '運用・保守', 'その他'
    ];

    /**
     * 職務経歴 編集画面の表示
     */
    public function index(Request $request)
    {
        $targetUserId = $request->query('user_id', auth()->id());

        if (!auth()->user()->is_admin && $targetUserId != auth()->id()) {
            $targetUserId = auth()->id();
        }

        $user = User::findOrFail($targetUserId);

        // 対象ユーザーの職務経歴を取得
        $careers = $user->careers()->orderBy('id', 'asc')->get()->map(function ($career) {
            // 期間文字列を復元
            $period = '';
            if (!empty($career->period_start)) {
                $end = $career->period_end;
                $period = $career->period_start . (!empty($end) && $end !== '現在' ? ' - ' . $end : ' - 現在');
            }

            // achievements カラムから JSON データを復元する
            $workItemsArray = [];
            $skillIdsArray = [];
            
            if (!empty($career->achievements)) {
                $extraData = json_decode($career->achievements, true);
                if (is_array($extraData)) {
                    $workItemsArray = $extraData['work_items'] ?? [];
                    $skillIdsArray = $extraData['skill_ids'] ?? [];
                }
            }

            return [
                'id'               => $career->id,
                'period'           => $period,
                'business_content' => $career->project_name ?? '',
                'phase_role'       => $career->phase ?? '',
                'work_items'       => $workItemsArray, // 💡 画面に復元
                'skill_ids'        => $skillIdsArray,  // 💡 画面に復元
            ];
        });

        if ($careers->isEmpty()) {
            $careers = [[
                'id'               => null,
                'period'           => '',
                'business_content' => '',
                'phase_role'       => '',
                'work_items'       => [],
                'skill_ids'        => [],
            ]];
        }

        return Inertia::render('Profile/WorkHistory/Index', [
            'target_user_id' => $user->id,
            'skills'         => SkillMaster::all(),
            'workItems'      => self::WORK_ITEMS,
            'careers'        => $careers,
        ]);
    }

    /**
     * 職務経歴の保存処理
     */
    public function store(Request $request)
    {
        $request->validate([
            'target_user_id' => 'required|exists:users,id',
            'careers'        => 'present|array',
        ]);

        $user = User::findOrFail($request->target_user_id);

        if (!auth()->user()->is_admin && $user->id != auth()->id()) {
            return back()->withErrors(['error' => '権限がありません。']);
        }

        try {
            DB::transaction(function () use ($user, $request) {
                // 既存の経歴を一度クリア
                $user->careers()->delete();

                foreach ($request->careers as $c) {
                    // 全て空の行はスキップ
                    if (empty($c['period']) && empty($c['business_content']) && empty($c['phase_role']) && empty($c['work_items']) && empty($c['skill_ids'])) {
                        continue;
                    }

                    // 期間の分解
                    $startAt = '未設定';
                    $endAt = '現在';
                    if (!empty($c['period'])) {
                        $periods = explode('-', $c['period']);
                        $startAt = trim($periods[0] ?? '未設定');
                        if (isset($periods[1])) {
                            $trimmedEnd = trim($periods[1]);
                            if ($trimmedEnd !== '' && $trimmedEnd !== '現在') {
                                $endAt = $trimmedEnd;
                            }
                        }
                    }

                    // 「作業項目」と「スキルID」を1つのJSON文字列にまとめて、achievementsカラムに突っ込む
                    $extraDataJson = json_encode([
                        'work_items' => array_values(array_filter($c['work_items'] ?? [])),
                        'skill_ids'  => array_values(array_filter($c['skill_ids'] ?? [])),
                    ], JSON_UNESCAPED_UNICODE);

                    // 実際のDB構造（NOT NULL制限）に適合させて保存
                    $user->careers()->create([
                        'company'          => '未設定', 
                        'period_start'     => $startAt,
                        'period_end'       => $endAt,
                        'position'         => '未設定', 
                        'project_name'     => $c['business_content'] ?? '未設定',
                        'responsibilities' => $c['business_content'] ?? '未設定', 
                        'phase'            => $c['phase_role'] ?? '未設定',
                        'team_size_role'   => '未設定', 
                        'achievements'     => $extraDataJson, // ここにまとめて保存！
                    ]);
                }
            });

            return redirect()->route('profile.index', ['user_id' => $user->id])
                ->with('message', '職務経歴を保存しました。');

        } catch (\Exception $e) {
            Log::error("職務経歴保存エラー: " . $e->getMessage());
            return back()->withErrors(['error' => '職務経歴の保存中にエラーが発生しました。']);
        }
    }
}