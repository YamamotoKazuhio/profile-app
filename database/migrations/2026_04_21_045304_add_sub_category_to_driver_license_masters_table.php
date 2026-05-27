<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('driver_license_masters', function (Blueprint $table) {
            // category カラムの直後に sub_category カラムを追加
            $table->string('sub_category')->nullable()->after('category');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('driver_license_masters', function (Blueprint $table) {
            // ロールバック時にカラムを削除
            $table->dropColumn('sub_category');
        });
    }
};
