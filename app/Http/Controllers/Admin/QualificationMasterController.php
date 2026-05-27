<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\QualificationMaster;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;

class QualificationMasterController extends Controller
{
    public function index(Request $request)
    {
        $category = $request->query('category', '自動車免許');
        $masters = QualificationMaster::where('category', $category)->orderBy('display_order')->get();
        return Inertia::render('Admin/QualificationMasters/Index', ['masters' => $masters, 'category' => $category]);
    }

    public function store(Request $request)
    {
        QualificationMaster::create($request->validate(['category' => 'required', 'sub_category' => 'nullable', 'name' => 'required', 'display_order' => 'required|integer']));
        return back();
    }

    public function select()
    {
        // 既存のデータからカテゴリ一覧を取得する例
        $categories = QualificationMaster::select('category')->distinct()->pluck('category');

        // または、もし固定のカテゴリがある場合は以下のように定義します
        // $categories = ['1. 第一種運転免許', '2. 第二種運転免許（旅客運送）', '3. 仮運転免許（練習用）'];

        return Inertia::render('Admin/QualificationMasters/Select', [
            'categories' => $categories
        ]);
    }

    public function update(Request $request, QualificationMaster $qualificationMaster)
    {
        $qualificationMaster->update($request->validate(['sub_category' => 'nullable', 'name' => 'required', 'display_order' => 'required|integer']));
        return back();
    }

    public function destroy(QualificationMaster $qualificationMaster)
    {
        $qualificationMaster->delete();
        return back();
    }

    public function import(Request $request)
    {
        // 2. ファイル確認
        if (!$request->hasFile('file')) {
            return back()->withErrors(['file' => 'ファイルが選択されていません。']);
        }

        $file = $request->file('file');
        $content = mb_convert_encoding(file_get_contents($file->getRealPath()), 'UTF-8', 'SJIS-win, UTF-8, ASCII');

        $temp = tmpfile();
        fwrite($temp, $content);
        rewind($temp);

        $handle = fopen(stream_get_meta_data($temp)['uri'], 'r');
        fgetcsv($handle); // ヘッダー除去

        // トランザクションと外部キー制約無効化で安全に全削除＆再作成
        try {
            \DB::beginTransaction();
            \DB::statement('SET FOREIGN_KEY_CHECKS=0;');

            // 全データを削除
            QualificationMaster::query()->delete();

            // データのインポート
            while (($data = fgetcsv($handle)) !== FALSE) {
                if (empty($data[2])) continue;

                QualificationMaster::create([
                    'category' => $data[0],
                    'sub_category' => $data[1] ?? null,
                    'name' => $data[2],
                    'type' => '免許',
                    'display_order' => (int)$data[3],
                ]);
            }

            \DB::statement('SET FOREIGN_KEY_CHECKS=1;');
            \DB::commit();
        } catch (\Exception $e) {
            \DB::rollBack();
            \DB::statement('SET FOREIGN_KEY_CHECKS=1;');
            \Log::error('インポートエラー: ' . $e->getMessage());
            return back()->withErrors(['file' => 'インポート失敗: ' . $e->getMessage()]);
        } finally {
            fclose($handle);
        }

        return back()->with('message', 'データをリセットしてインポートしました');
    }

    public function export(Request $request)
    {
        $masters = QualificationMaster::where('category', $request->query('category'))->get();
        $callback = function () use ($masters) {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, ['category', 'sub_category', 'name', 'display_order']);
            foreach ($masters as $m) fputcsv($handle, [$m->category, $m->sub_category, $m->name, $m->display_order]);
            fclose($handle);
        };
        return response()->stream($callback, 200, ['Content-Type' => 'text/csv', 'Content-Disposition' => 'attachment; filename="data.csv"']);
    }
}
