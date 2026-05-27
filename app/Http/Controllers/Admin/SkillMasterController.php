<?php

// SkillMasterController.php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SkillMaster;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\StreamedResponse;

class SkillMasterController extends Controller
{
    public function index()
       {
            // orderBy の前に latest() や fresh() を組み合わせるか、
        // 明示的にクエリを投げるようにします
        $skills = SkillMaster::query()->orderBy('display_order', 'asc')->get();

        return Inertia::render('Admin/Skills/Index', [
            'skills' => $skills
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category' => 'required|string|max:255',
            'subcategory' => 'required|string|max:255',
            'skill_name' => 'required|string|max:255|unique:skill_masters,skill_name', // 重複チェック
            'display_order' => 'required|integer',
        ]);

        SkillMaster::create($validated);
        return back()->with('message', '登録しました');
    }

    public function update(Request $request, SkillMaster $skill) // ※Model Bindingで受け取る
    {
        $validated = $request->validate([
            'category' => 'required|string|max:255',
            'subcategory' => 'required|string|max:255',
            'skill_name' => 'required|string|max:255',
            'display_order' => 'required|integer',
        ]);

        $skill->update($validated);
        return back()->with('message', '更新しました');
    }

    public function destroy($id)
    {
        // findではなく消去するIDを直接指定してクエリを実行
        $deleted = SkillMaster::where('id', $id)->delete();

        \Log::info("ID: {$id} の削除結果: " . ($deleted ? '成功' : '失敗'));

        return redirect()->route('admin.skills.index');
    }

    public function export()
    {
        return new StreamedResponse(function () {
            $handle = fopen('php://output', 'w');
            stream_filter_prepend($handle, 'convert.iconv.UTF-8/CP932//IGNORE');
            fputcsv($handle, ['ID', 'カテゴリ', 'サブカテゴリ', 'スキル名', '表示順']);
            foreach (SkillMaster::all() as $s) fputcsv($handle, [$s->id, $s->category, $s->subcategory, $s->skill_name, $s->display_order]);
            fclose($handle);
        }, 200, ['Content-Type' => 'text/csv', 'Content-Disposition' => 'attachment; filename="skills.csv"']);
    }

    public function import(Request $request)
    {
        $request->validate(['file' => 'required|file|mimes:csv,txt']);
        $path = $request->file('file')->getRealPath();
        $content = mb_convert_encoding(file_get_contents($path), 'UTF-8', 'SJIS-win,UTF-8');
        $temp = tmpfile(); fwrite($temp, $content); rewind($temp);
        fgetcsv($temp); 
        while (($row = fgetcsv($temp)) !== false) {
            SkillMaster::updateOrCreate(['id' => $row[0] ?? null], [
                'category' => $row[1], 'subcategory' => $row[2], 'skill_name' => $row[3], 'display_order' => $row[4] ?? 0
            ]);
        }
        fclose($temp);
        return redirect()->route('admin.skills.index');
    }
}