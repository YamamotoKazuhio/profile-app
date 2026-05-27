<?php

namespace App\Http\Controllers;

use App\Models\Career;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CareerController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'careers' => 'present|array',
            'careers.*.company' => 'required|string',
            'careers.*.period_start' => 'required|string',
        ]);

        DB::transaction(function () use ($request) {
            /** @var \App\Models\User $user */
            $user = Auth::user();
            $user->careers()->delete();

            foreach ($request->careers as $career) {
                $user->careers()->create([
                    'company' => $career['company'],
                    'period_start' => $career['period_start'],
                    'period_end' => $career['period_end'],
                    'position' => $career['position'],
                    'project_name' => $career['project_name'],
                    'responsibilities' => $career['responsibilities'],
                    'phase' => $career['phase'],
                    'team_size_role' => $career['team_size_role'],
                    'achievements' => $career['achievements'] ?? null,
                ]);
            }
        });

        return redirect()->route('profile.index')->with('message', '職務経歴を更新しました。');

    }

    public function edit()
    {
        /** @var \App\Models\User $user */
        $user = auth()->user();

        return inertia('Careers/Edit', [
            // from_date ではなく period_start を使う
            'existingCareers' => $user->careers()->orderBy('period_start', 'desc')->get()
        ]);
    }
}
