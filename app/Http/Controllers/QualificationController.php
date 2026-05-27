<?php

/**
 * 資格選択用コントローラー
 * app/Http/Controllers/QualificationController.php 
 */
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Http\Controllers\Controller; // 追加

class QualificationController extends Controller
{
    public function select(Request $request)
    {
        // クエリパラメータから user_id を取得
        $targetUserId = $request->query('user_id', auth()->id());

        return Inertia::render('Profile/Qualifications/SelectCategory', [
            'target_user_id' => (int)$targetUserId,
        ]);
    }
}
