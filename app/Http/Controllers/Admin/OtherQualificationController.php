<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\OtherQualification;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\StreamedResponse;

class OtherQualificationController extends Controller
{

    // 一覧表示
    public function index()
    {
        $qualifications = \App\Models\OtherQualification::all();

        //die("コントローラーに到達しています！");
        //dd($qualifications);

        return inertia('Admin/OtherQualifications/Index', [
            'qualifications' => $qualifications
        ]);
    }

    // 登録処理
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'acquired_date' => 'nullable|date',
        ]);
	
	// ログイン中の管理者ユーザーのIDをセット
	$validated['user_id'] = auth()->id();

        OtherQualification::create($validated);

        return redirect()->back()->with('success', '登録しました');
    }

    // 更新処理
    public function update(Request $request, OtherQualification $otherQualification)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'acquired_date' => 'nullable|date',
        ]);

        $otherQualification->update($validated);

        return redirect()->back()->with('success', '更新しました');
    }

    // 削除処理
    public function destroy(OtherQualification $otherQualification)
    {
        $otherQualification->delete();

        return redirect()->back()->with('success', '削除しました');
    }

    public function show($id)
    {
        // 必要ない場合は404を返すか、何もしない
        abort(404);
    }

    // CSVエクスポート
    public function export()
    {
        $fileName = 'other_qualifications_export.csv';
        $qualifications = OtherQualification::orderBy('created_at', 'desc')->get();

        $response = new StreamedResponse(function () use ($qualifications) {
            $handle = fopen('php://output', 'w');
            // Excelで開くためにShift-JISへ変換
            stream_filter_prepend($handle, 'convert.iconv.UTF-8/CP932');

            // ヘッダー行
            fputcsv($handle, ['ID', '資格名', '取得日']);

            foreach ($qualifications as $q) {
                fputcsv($handle, [
                    $q->id,
                    $q->name,
                    $q->acquired_date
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
        $file = $request->file('file');
        $path = $file->getRealPath();

        // 文字コード処理
        $content = mb_convert_encoding(file_get_contents($path), 'UTF-8', 'SJIS-win,UTF-8');
        $tempFile = tmpfile();
        fwrite($tempFile, $content);
        rewind($tempFile);

        fgetcsv($tempFile); // ヘッダー行をスキップ

        while (($data = fgetcsv($tempFile)) !== false) {
            // $data[0] が空、または数値でない場合はIDを無視する
            $id = (!empty($data[0]) && is_numeric($data[0])) ? $data[0] : null;

            \App\Models\OtherQualification::updateOrCreate(
                ['id' => $id], // id が null なら新規作成扱いになる
                [
                    'name' => $data[1],
                    'acquired_date' => !empty($data[2]) ? $data[2] : null
                ]
            );
        }
        fclose($tempFile);

        return redirect()->back()->with('success', 'インポートが完了しました');
    }
}
