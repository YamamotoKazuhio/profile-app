<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Profile\CareerController;
use App\Http\Controllers\Admin\DriveLicenseController;
use App\Http\Controllers\Admin\ItQualificationController;
use App\Http\Controllers\Admin\OtherQualificationController;
use App\Http\Controllers\Admin\SkillMasterController;
use App\Http\Controllers\Admin\UserManagementController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// --- 公開ページ ---
Route::get('/', function () {
    return Inertia::render('profile_top', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
});

// --- 認証が必要な共通ルート ---
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    //pdfファイル生成用
        Route::get('/admin/profile/{user}/pdf', [App\Http\Controllers\Admin\ProfilePdfController::class, 'download'])
        ->name('admin.profile.pdf');

    // ユーザー設定
    //Route::get('/user-settings', [ProfileController::class, 'edit'])->name('profile.edit');
    //Route::patch('/user-settings', [ProfileController::class, 'update'])->name('profile.update');
    //Route::delete('/user-settings', [ProfileController::class, 'destroy'])->name('profile.destroy');
    
    // プロフィール管理
    Route::get('/profile', [ProfileController::class, 'index'])->name('profile.index');
    Route::get('/profile/guide', [ProfileController::class, 'guide'])->name('profile.guide');
    Route::get('/profile/edit-info', [ProfileController::class, 'editInfo'])->name('profile.edit-info');
    Route::post('/profile/edit-info', [ProfileController::class, 'updateInfo'])->name('profile.update-info');
    Route::patch('/profile/edit-info', [ProfileController::class, 'updateInfo'])->name('profile.update-patch');

    // ITスキル選択・登録用
    Route::get('/profile/edit-skills', [App\Http\Controllers\SkillController::class, 'edit'])->name('skills.edit');
    Route::post('/profile/edit-skills', [App\Http\Controllers\SkillController::class, 'update'])->name('skills.update');

    // 資格選択
    Route::get('/profile/qualifications/select', [App\Http\Controllers\QualificationController::class, 'select'])
        ->name('profile.qualifications.select');
    
    // 運転免許の編集画面
    Route::get('/profile/drive-licenses', [App\Http\Controllers\Profile\DriveLicenseController::class, 'edit'])
        ->name('profile.drive-licenses.edit');
    Route::post('/profile/drive-licenses', [App\Http\Controllers\Profile\DriveLicenseController::class, 'update'])
        ->name('profile.drive-licenses.update');
    
    // IT資格の編集画面
    Route::get('/profile/it-qualifications', [App\Http\Controllers\Profile\ItQualificationController::class, 'edit'])
        ->name('profile.it-qualifications.edit');
    Route::post('/profile/it-qualifications', [App\Http\Controllers\Profile\ItQualificationController::class, 'update'])
        ->name('profile.it-qualifications.update');
    
    // その他の資格・免許の編集画面
    Route::get('/profile/other-qualifications', [App\Http\Controllers\Profile\OtherQualificationController::class, 'edit'])
        ->name('profile.other-qualifications.edit');
    Route::post('/profile/other-qualifications', [App\Http\Controllers\Profile\OtherQualificationController::class, 'update'])
        ->name('profile.other-qualifications.update');

    // --- 【追加】職務経歴関連ルート ---
    Route::get('/profile/work-history', [CareerController::class, 'index'])->name('profile.work-history.index');
    Route::post('/profile/work-history', [CareerController::class, 'store'])->name('profile.work-history.store');

});

// --- 管理者専用ルート ---
Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin'])->group(function () {


    
    // 管理者ダッシュボード
    Route::get('/dashboard', function () {
        return Inertia::render('Admin/Dashboard');
    })->name('dashboard');

    // マニュアル・ドキュメント用ルート
    Route::get('/docs/spec', function () {
        return Inertia::render('Admin/Docs/Spec');
    })->name('docs.spec');

    Route::get('/docs/guide', function () {
        return Inertia::render('Admin/Docs/Guide');
    })->name('docs.guide');

    // カテゴリ選択
    Route::get('/master-select', function () {
        return Inertia::render('Admin/CategorySelect');
    })->name('master.select');

    // ITスキル管理
    Route::get('skills/export', [SkillMasterController::class, 'export'])->name('skills.export');
    Route::post('skills/import', [SkillMasterController::class, 'import'])->name('skills.import');
    Route::resource('skills', SkillMasterController::class)->names('skills');

    // 運転免許管理
    Route::get('drive-licenses/export', [DriveLicenseController::class, 'export'])->name('drive-licenses.export');
    Route::post('drive-licenses/import', [DriveLicenseController::class, 'import'])->name('drive-licenses.import');
    Route::resource('drive-licenses', DriveLicenseController::class)->names('drive-licenses');

    // IT資格マスタ管理
    Route::get('it-qualifications/export', [ItQualificationController::class, 'export'])->name('it-qualifications.export');
    Route::post('it-qualifications/import', [ItQualificationController::class, 'import'])->name('it-qualifications.import');
    Route::resource('it-qualifications', ItQualificationController::class)->names('it-qualifications');

    // その他資格・免許マスタ管理  
    Route::get('other-qualifications/export', [OtherQualificationController::class, 'export'])->name('other-qualifications.export');    
    Route::post('other-qualifications/import', [OtherQualificationController::class, 'import'])->name('other-qualifications.import');
    Route::resource('other-qualifications', OtherQualificationController::class)->names('other-qualifications');

    // 管理者による職務経歴修正ルート （ユーザープロフィールの職務経歴を管理者が編集できるようにする）
    Route::get('/users/{user}/careers/{career}/edit', [CareerController::class, 'edit'])->name('career.edit');
    Route::patch('/users/{user}/careers/{career}', [CareerController::class, 'update'])->name('career.update');

    // ユーザープロフィール一覧
    Route::get('/users-profile', [UserManagementController::class, 'profileIndex'])->name('users.index');
    // 個別詳細表示（必要に応じて）
    //Route::get('/users/{user}', [UserManagementController::class, 'show'])->name('users.show');
        
    // ユーザー管理
    Route::resource('manage-users', UserManagementController::class)
        ->names('manage-users')
        ->parameters(['manage-users' => 'user']);
});

require __DIR__.'/auth.php';