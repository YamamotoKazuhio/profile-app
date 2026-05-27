<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ItQualification;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ItQualificationController extends Controller
{
    // 一覧表示
    public function index()
    {
        return Inertia::render('Admin/ItQualifications/Index', [
            'masters' => ItQualification::orderBy('display_order', 'asc')->get()
        ]);
    }

    // 新規登録
    public function store(Request $request)
    {
        $validated = $request->validate([
            'category' => 'required',
            'sub_category' => 'required',
            'name' => 'required',
            'display_order' => 'integer',
        ]);

        ItQualification::create($validated);
        return back()->with('message', '登録しました');
    }

    // 更新
    public function update(Request $request, ItQualification $itQualification)
    {
        $validated = $request->validate([
            'category' => 'required',
            'sub_category' => 'required',
            'name' => 'required',
            'display_order' => 'integer',
        ]);

        $itQualification->update($validated);
        return back()->with('message', '更新しました');
    }

    // 削除
    public function destroy(ItQualification $itQualification)
    {
        $itQualification->delete();
        return back()->with('message', '削除しました');
    }

    // CSVエクスポート
    public function export()
    {
        $fileName = 'it_qualifications_export.csv';
        $masters = ItQualification::orderBy('display_order', 'asc')->get();

        $response = new StreamedResponse(function () use ($masters) {
            $handle = fopen('php://output', 'w');

            // 修正箇所：末尾に //IGNORE を追加
            // これにより、変換不能な文字が含まれていてもエラーにならず処理が続行されます
            stream_filter_prepend($handle, 'convert.iconv.UTF-8/CP932//IGNORE');

            fputcsv($handle, ['ID', 'カテゴリ', 'サブカテゴリ', '資格名', '表示順']);

            foreach ($masters as $m) {
                fputcsv($handle, [
                    $m->id,
                    $m->category,
                    $m->sub_category,
                    $m->name,
                    $m->display_order
                ]);
            }
            fclose($handle);
        }, 200, [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename=\"$fileName\"",
        ]);

        return $response;
    }

    // CSVインポート
    public function import(Request $request)
    {
        $request->validate(['file' => 'required|file|mimes:csv,txt']);

        $path = $request->file('file')->getRealPath();
        // 文字コード変換
        $content = mb_convert_encoding(file_get_contents($path), 'UTF-8', 'SJIS-win,UTF-8');

        // 一時ファイルを使って安定させる
        $tempFile = tmpfile();
        fwrite($tempFile, $content);
        rewind($tempFile);

        fgetcsv($tempFile); // ヘッダーをスキップ

        while (($data = fgetcsv($tempFile)) !== FALSE) {
            // 空行やデータの欠落をスキップ
            if (empty($data[3])) continue;

            // IDが存在する場合はIDで検索、なければ名前で検索するハイブリッド方式
            $searchKey = !empty($data[0]) && is_numeric($data[0])
                ? ['id' => $data[0]]
                : ['name' => trim($data[3])];

            ItQualification::updateOrCreate(
                $searchKey,
                [
                    'category'      => trim($data[1] ?? ''),
                    'sub_category'  => trim($data[2] ?? ''),
                    'name'          => trim($data[3]),
                    'display_order' => (int)($data[4] ?? 0)
                ]
            );
        }
        fclose($tempFile);

        return back()->with('message', 'インポート完了');
    }
}
