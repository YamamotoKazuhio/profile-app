<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * マイグレーション実行時の処理 (カラムの削除)
     */
    public function up(): void
    {
        Schema::table('other_qualifications', function (Blueprint $table) {
            // ?? 外部キー制約を先に解除してから、カラムを削除します
            $table->dropForeign(['user_id']);
            $table->dropColumn('user_id');
        });
    }

    /**
     * ロールバック（元に戻す）時の処理
     */
    public function down(): void
    {
        Schema::table('other_qualifications', function (Blueprint $table) {
            // もし元に戻す場合は、再度カラムと外部キーを作成する
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('cascade');
        });
    }};
