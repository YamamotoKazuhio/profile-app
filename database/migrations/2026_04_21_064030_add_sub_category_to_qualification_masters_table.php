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
        Schema::table('qualification_masters', function (Blueprint $table) {
            // name カラムの後ろに sub_category を追加
            $table->string('sub_category')->nullable()->after('name');
        });
    }

    public function down(): void
    {
        Schema::table('qualification_masters', function (Blueprint $table) {
            $table->dropColumn('sub_category');
        });
    }
};
