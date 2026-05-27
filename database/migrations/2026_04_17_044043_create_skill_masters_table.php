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
        // 1. skill_mastersテーブルが存在しない場合のみ作成
        if (!Schema::hasTable('skill_masters')) {
            Schema::create('skill_masters', function (Blueprint $table) {
                $table->id();
                $table->string('category');
                $table->string('subcategory');
                $table->string('skill_name');
                $table->integer('display_order')->default(0);
                $table->timestamps();
            });
        }

        // 2. user_skillsテーブルのカラム追加（存在チェック付き）
        Schema::table('user_skills', function (Blueprint $table) {
            // skill_master_id がない場合のみ追加
            if (!Schema::hasColumn('user_skills', 'skill_master_id')) {
                $table->foreignId('skill_master_id')->nullable()->constrained('skill_masters')->onDelete('cascade');
            }
            // note がない場合のみ追加
            if (!Schema::hasColumn('user_skills', 'note')) {
                $table->text('note')->nullable();
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('user_skills', function (Blueprint $table) {
            if (Schema::hasColumn('user_skills', 'skill_master_id')) {
                $table->dropForeign(['skill_master_id']);
                $table->dropColumn('skill_master_id');
            }
            if (Schema::hasColumn('user_skills', 'note')) {
                $table->dropColumn('note');
            }
        });
        Schema::dropIfExists('skill_masters');
    }
};