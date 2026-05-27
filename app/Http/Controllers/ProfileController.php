<?php

namespace App\Http\Controllers;

use App\Models\Profile;
use App\Models\Skill;
use App\Models\Career;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class ProfileController extends Controller
{
     public function guide()
    {
        return Inertia::render('Profile/Guide');
    }

       public function index(Request $request)
    {
        $targetUserId = $request->query('user_id', auth()->id());

        $user = User::with([
            'driveLicenses',
            'itQualifications',
            'otherQualifications',
            'careers'
        ])->find($targetUserId);

        if (!$user) {
            abort(404, '指定されたユーザーが見つかりません。');
        }

        $profile = Profile::where('user_id', $targetUserId)->first();

        $groupedSkills = Skill::where('user_id', $targetUserId)
            ->get()
            ->groupBy('category');

        $qualifications = collect()
            ->concat($user->driveLicenses ?? [])
            ->concat($user->itQualifications ?? [])
            ->concat($user->otherQualifications ?? []);

        // 💡 【究極のスキルマスタ強制抽出ロジック】
        // テーブル名やカラム名の推測を一切やめ、データベース内の「skill」という文字が入った
        // すべてのテーブルから、idとそれに対応する名前らしき文字列を絨毯爆撃で取得して1つの巨大な辞書に合成します。
        $userSkillsMap = [];
        try {
            $tables = DB::select('SHOW TABLES');
            $dbName = DB::getDatabaseName();
            $keyName = "Tables_in_{$dbName}";
            
            foreach ($tables as $table) {
                if (isset($table->$keyName)) {
                    $tableName = $table->$keyName;
                    
                    // スキルに関連しそうなテーブル（careers関連以外）をすべてスキャン
                    if (str_contains($tableName, 'skill') && !str_contains($tableName, 'career')) {
                        $columns = DB::getSchemaBuilder()->getColumnListing($tableName);
                        
                        // idカラムが存在することを確認
                        if (in_array('id', $columns)) {
                            // 名前が入っていそうなカラム候補を定義
                            $nameColumns = ['skill_name', 'name', 'title', 'label'];
                            foreach ($nameColumns as $col) {
                                if (in_array($col, $columns)) {
                                    $data = DB::table($tableName)->pluck($col, 'id')->toArray();
                                    if (!empty($data)) {
                                        // 既存の辞書にマージ（新しい発見があれば追加）
                                        $userSkillsMap = $userSkillsMap + $data;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        } catch (\Exception $e) {
            Log::error("絨毯爆撃マスタ取得失敗: " . $e->getMessage());
        }

        // 職務経歴データの取得と整形
        $careers = $user->careers()->orderBy('id', 'asc')->get()->map(function ($career) use ($userSkillsMap) {
            // 期間の組み立て
            $period = $career->period_start;
            if (!empty($career->period_end)) {
                $period .= ' - ' . $career->period_end;
            } else {
                $period .= ' - 現在';
            }

            // 業務内容
            $businessContent = $career->project_name ?? '';
            
            // 担当フェーズ・役割
            $roleValue = $career->phase ?? '未設定';
            
            $workItemsArray = [];
            $skillsArray = [];

            if (!empty($career->achievements)) {
                $achievementsData = json_decode($career->achievements, true);
                
                if (is_array($achievementsData)) {
                    // 1. 作業項目の抽出
                    if (!empty($achievementsData['work_items']) && is_array($achievementsData['work_items'])) {
                        $workItemsArray = $achievementsData['work_items'];
                    }
                    
                    // 2. スキルIDからスキル名への変換
                    if (!empty($achievementsData['skill_ids']) && is_array($achievementsData['skill_ids'])) {
                        foreach ($achievementsData['skill_ids'] as $skillId) {
                            $skillId = (int)$skillId; // 確実に数値型にキャスト
                            
                            if (isset($userSkillsMap[$skillId]) && !empty($userSkillsMap[$skillId])) {
                                $skillsArray[] = $userSkillsMap[$skillId];
                            } else {
                                // 💡 【最終救済措置】もし辞書になくても、フロントで空バッジになるのを防ぐため、
                                // IDそのものを一旦文字として突っ込む、またはデバッグ用に残す（必要に応じて）
                                // $skillsArray[] = "ID:" . $skillId; 
                            }
                        }
                    }
                }
            }
            
            // フロントエンド（Index.jsx）が「配列」として確実に処理できるように厳密に整形
            $finalSkills = array_values(array_unique(array_filter($skillsArray)));
            $finalWorkItems = array_values(array_unique(array_filter($workItemsArray)));

            return [
                'id'               => $career->id,
                'period'           => $period,
                'business_content' => $businessContent,
                'project_name'     => $businessContent, 
                'phase_role'       => $roleValue,
                'description'      => $roleValue,
                'role'             => $roleValue,
                'work_items'       => $finalWorkItems,
                'work_item'        => $finalWorkItems, 
                'skills'           => $finalSkills,
            ];
        });

        return Inertia::render('Profile/Index', [
            'user' => [
                'id'              => $user->id,
                'name'            => $user->name,
                'furigana'        => $user->furigana,
                'employee_number' => $user->employee_number,
                'department'      => $user->department,
                'joined_date'     => $user->joined_date,
            ],
            'profile' => [
                'location_type' => $profile->location_type ?? 'domestic',
                'location'      => $profile->location ?? '',
                'hobbies'       => $profile->hobbies ?? '',
                'photo_path'    => $profile->photo_path ?? null,
            ],
            'groupedSkills'  => $groupedSkills,
            'careers'        => $careers,
            'qualifications' => $qualifications,
            'can_edit'       => (auth()->id() == $targetUserId) || auth()->user()->is_admin,
        ]);
    }

    public function editInfo(Request $request)
    {
        $targetUserId = $request->query('user_id', auth()->id());

        if (!auth()->user()->is_admin && $targetUserId != auth()->id()) {
            $targetUserId = auth()->id();
        }

        $user = User::findOrFail($targetUserId);
        $profile = Profile::where('user_id', $user->id)->first();

        return Inertia::render('Profile/EditInfo', [
            'target_user_id' => $user->id,
            'profile' => [
                'name'            => $user->name,
                'kana'            => $user->furigana,
                'employee_number' => $user->employee_number,
                'department'      => $user->department,
                'hired_date'      => $user->joined_date,
                'location_type'   => $profile?->location_type ?? 'domestic',
                'location'        => $profile?->location,
                'hobbies'         => $profile?->hobbies,
                'photo_path'      => $profile?->photo_path,
            ],
        ]);
    }

    public function updateInfo(Request $request)
    {
        $targetUserId = $request->input('target_user_id');

        if (!auth()->user()->is_admin && $targetUserId != auth()->id()) {
            return back()->withErrors(['error' => '権限がありません。']);
        }

        $user = User::findOrFail($targetUserId);

        $request->validate([
            'name'            => 'required|string|max:255',
            'kana'            => 'required|string|max:255',
            'employee_number' => 'required|string|unique:users,employee_number,' . $user->id,
            'department'      => 'required|string|max:255',
            'hired_date'      => 'required|date',
            'location_type'   => 'required|in:domestic,overseas',
            'location'        => 'nullable|string|max:255',
            'hobbies'         => 'nullable|string',
            'photo'           => 'nullable|image|max:2048',
        ]);

        try {
            DB::beginTransaction();

            $user->update([
                'name'            => $request->name,
                'full_name'       => $request->name,
                'furigana'        => $request->kana,
                'employee_number' => $request->employee_number,
                'department'      => $request->department,
                'joined_date'     => $request->hired_date,
            ]);

            $profileData = [
                'name'          => $request->name,
                'kana'          => $request->kana,
                'location_type' => $request->location_type,
                'location'      => $request->location,
                'hobbies'       => $request->hobbies,
            ];

            if ($request->hasFile('photo')) {
                $path = $request->file('photo')->store('profile_photos', 'public');
                $profileData['photo_path'] = $path;
            }

            Profile::updateOrCreate(
                ['user_id' => $user->id],
                $profileData
            );

            DB::commit();

            return redirect()->route('profile.index', ['user_id' => $user->id])
                ->with('message', '情報を更新しました。');

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error("更新失敗: " . $e->getMessage());
            return back()->withErrors(['error' => '保存に失敗しました。']);
        }
    }
}