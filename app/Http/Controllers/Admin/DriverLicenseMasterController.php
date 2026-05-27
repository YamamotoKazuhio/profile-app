<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DriveLicense;
use App\Models\DriverLicenseMaster;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\StreamedResponse;

class DriverLicenseMasterController extends Controller
{
    public function index(Request $request)
    {
        // 階層構造で見やすくグループ化して取得
        $licenses = DriveLicense::orderBy('category')
            ->orderBy('sub_category')
            ->orderBy('display_order')
            ->get()
            ->groupBy(['category', 'sub_category']); // 大・中でグループ化

        return Inertia::render('Admin/DriveLicenses/Index', [
            'licenses' => $licenses
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category' => 'required|string',
            'license_name' => 'required|string',
            'display_order' => 'required|integer',
        ]);
        DriverLicenseMaster::create($validated);
        return back()->with('message', '登録しました');
    }

    public function update(Request $request, DriverLicenseMaster $driverLicenseMaster)
    {
        $validated = $request->validate([
            'category' => 'required|string',
            'license_name' => 'required|string',
            'display_order' => 'required|integer',
        ]);
        $driverLicenseMaster->update($validated);
        return back()->with('message', '更新しました');
    }

    public function destroy(DriverLicenseMaster $driverLicenseMaster)
    {
        $driverLicenseMaster->delete();
        return back()->with('message', '削除しました');
    }

    public function export()
    {
        $headers = [
            "Content-type" => "text/csv",
            "Content-Disposition" => "attachment; filename=driver_license_masters.csv",
        ];

        $callback = function () {
            $file = fopen('php://output', 'w');
            fputcsv($file, ['ID', 'カテゴリ', '免許名称', '表示順']);
            DriverLicenseMaster::all()->each(fn($m) => fputcsv($file, [$m->id, $m->category, $m->license_name, $m->display_order]));
            fclose($file);
        };

        return new StreamedResponse($callback, 200, $headers);
    }
}
