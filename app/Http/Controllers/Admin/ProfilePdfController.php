<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Mpdf\Mpdf;

class ProfilePdfController extends Controller
{
    /**
     * プロフィールPDFを生成してダウンロードする
     *
     * @param  \App\Models\User  $user
     * @return \Illuminate\Http\Response
     */
    public function download(User $user)
    {
        // 1. 画面表示側と完全に一致する、確実なリレーションをロード
        $user->load([
            'profile', 
            'driveLicenses', 
            'itQualifications', 
            'otherQualifications', 
            'careers'
        ]);

        // 2. DBから直接このユーザーのITスキルデータを取得（画面左側のスキル一覧用）
        $userSkills = DB::table('user_skills')
            ->where('user_id', $user->id)
            ->get();

        // カテゴリ別にグループ化
        $groupedSkills = [];
        if ($userSkills && $userSkills->count() > 0) {
            $groupedSkills = $userSkills->groupBy('category');
        }

        // 💡 資格・免許のデータを完全に結合（画面表示側と同一のロジック）
        $qualifications = collect()
            ->concat($user->driveLicenses ?? [])
            ->concat($user->itQualifications ?? [])
            ->concat($user->otherQualifications ?? []);

        // 💡 【確定マスター辞書の取得】
        $userSkillsMap = [];
        try {
            // 個人スキル（2件目救済用）
            $userSkillsMap = DB::table('user_skills')->pluck('skill_name', 'id')->toArray();
            
            // 共通マスタ（1件目救済用）
            if (DB::getSchemaBuilder()->hasTable('skill_masters')) {
                $masterData = DB::table('skill_masters')->pluck('skill_name', 'id')->toArray();
                $userSkillsMap = $userSkillsMap + $masterData; 
            }
        } catch (\Exception $e) {
            Log::error("PDF用スキルマスタ取得失敗: " . $e->getMessage());
        }

        // 💡 【職務経歴データの整形】
        $formattedCareers = $user->careers()->orderBy('id', 'asc')->get()->map(function ($career) use ($userSkillsMap) {
            
            $workItemsArray = [];
            $skillsArray = [];

            if (!empty($career->achievements)) {
                $achievementsData = json_decode($career->achievements, true);
                if (is_array($achievementsData)) {
                    // 作業項目
                    if (!empty($achievementsData['work_items']) && is_array($achievementsData['work_items'])) {
                        $workItemsArray = $achievementsData['work_items'];
                    }
                    // スキル名
                    if (!empty($achievementsData['skill_ids']) && is_array($achievementsData['skill_ids'])) {
                        foreach ($achievementsData['skill_ids'] as $skillId) {
                            $skillId = (int)$skillId;
                            if (isset($userSkillsMap[$skillId]) && !empty($userSkillsMap[$skillId])) {
                                $skillsArray[] = $userSkillsMap[$skillId];
                            }
                        }
                    }
                }
            }

            $finalSkills = array_values(array_unique(array_filter($skillsArray)));
            $finalWorkItems = array_values(array_unique(array_filter($workItemsArray)));
            $roleValue = $career->phase ?? '未設定';

            return (object)[
                'id'               => $career->id,
                'start_at'         => $career->period_start, 
                'end_at'           => (!empty($career->period_end) && $career->period_end !== '現在') ? $career->period_end : null, 
                'project_name'     => $career->project_name ?? '', 
                'description'      => $roleValue,            
                'work_items'       => $finalWorkItems,
                'skills'           => $finalSkills,
                'phase_role'       => $roleValue,
            ];
        });

        // 3. Bladeテンプレートを読み込み
        $html = view('pdf.profile', [
            'user' => $user,
            'profile' => $user->profile,
            'groupedSkills' => $groupedSkills,
            'qualifications' => $qualifications, // 💡 結合済みの資格データを渡す
            'careers' => $formattedCareers, 
        ])->render();

        // 4. mPDF設定
        $defaultConfig = (new \Mpdf\Config\ConfigVariables())->getDefaults();
        $fontDirs = $defaultConfig['fontDir'];
        $defaultFontConfig = (new \Mpdf\Config\FontVariables())->getDefaults();
        $fontData = $defaultFontConfig['fontdata'];

        $mpdf = new Mpdf([
            'format' => 'A4',
            'orientation' => 'P',                  
            'tempDir' => storage_path('app/mpdf'), 
            'fontDir' => array_merge($fontDirs, [
                storage_path('fonts'),
            ]),
            'fontdata' => array_merge($fontData, [
                'ipagothic' => [
                    'R' => 'ipag.ttf',
                ]
            ]),
            'default_font' => 'ipagothic'
        ]);

        $mpdf->WriteHTML($html);
        $filename = $user->name . '_プロフィール.pdf';

        return response($mpdf->Output($filename, 'D'))
            ->header('Content-Type', 'application/pdf');
    }
}