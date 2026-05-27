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
        Schema::create('career_skill', function (Blueprint $table) {
            $table->id();
            // 職務経歴テーブル(careers)とのリレーション
            $table->foreignId('career_id')->constrained('careers')->onDelete('cascade');
            // スキルマスタテーブル(skill_masters)とのリレーション
            $table->foreignId('skill_id')->constrained('skill_masters')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('career_skill');
    }
};