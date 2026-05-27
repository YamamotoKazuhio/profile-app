<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DriveLicense;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\StreamedResponse;

class DriveLicenseController extends Controller
{
    // 一覧表示
    public function index()
    {
        // '運転免許' という固定の絞り込みを外し、全データを取得して並び替える
        $masters = DriveLicense::orderBy('display_order', 'asc')->get();

        return Inertia::render('Admin/DriveLicenses/Index', [
            'masters' => $masters
        ]);
    }

    // 新規登録
    public function store(Request $request)
    {
        $validated = $request->validate([
            'category' => 'required',
            'sub_category' => 'required',
            'name' => 'required|unique:drive_licenses,name', // ★ここを追加！
            'display_order' => 'integer',
        ]);

        DriveLicense::create($validated);
        return back();
    }

    // 更新
    public function update(Request $request, DriveLicense $driveLicense)
    {
        $validated = $request->validate([
            'category' => 'required',
            'sub_category' => 'required',
            'name' => 'required',
            'display_order' => 'integer',
        ]);

        $driveLicense->update($validated);
        return back();
    }

    // 削除
    public function destroy(DriveLicense $driveLicense)
    {
        $driveLicense->delete();
        return back()->with('message', '削除しました');
    }

    // CSVエクスポート
    public function export()
    {
        $fileName = 'drive_licenses_export.csv';
        $licenses = DriveLicense::where('category', '運転免許')->get();

        $response = new StreamedResponse(function () use ($licenses) {
            $handle = fopen('php://output', 'w');
            // 文字化け防止のためのBOM
            fprintf($handle, chr(0xEF) . chr(0xBB) . chr(0xBF));
            fputcsv($handle, ['ID', 'カテゴリ', 'サブカテゴリ', '免許名', '表示順']);

            foreach ($licenses as $license) {
                fputcsv($handle, [
                    $license->id,
                    $license->category,
                    $license->sub_category,
                    $license->name,
                    $license->display_order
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

        $content = mb_convert_encoding(file_get_contents($path), 'UTF-8', 'SJIS-win,UTF-8');
        $handle = fopen('data://text/plain,' . urlencode($content), 'r');

        fgetcsv($handle); // ヘッダーをスキップ

        while (($data = fgetcsv($handle)) !== FALSE) {
            // CSV: ID(0), カテゴリ(1), サブカテゴリ(2), 免許名(3), 表示順(4)
            if (isset($data[3])) {
                \App\Models\DriveLicense::updateOrCreate(
                    ['name' => trim($data[3])],
                    [
                        'category' => trim($data[1]),
                        'sub_category' => trim($data[2]),
                        'display_order' => (int)($data[4] ?? 0)
                    ]
                );
            }
        }
        fclose($handle);
        return back()->with('message', 'インポート完了');
    }
}
