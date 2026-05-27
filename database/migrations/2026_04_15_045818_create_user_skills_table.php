<?php

// database/migrations/xxxx_xx_xx_xxxxxx_create_user_skills_table.php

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
        Schema::create('user_skills', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('category'); // １．Microsoft製品 など
            $table->string('subcategory'); // 1-1.Officeソフトウェア など
            $table->string('skill_name'); // スキル名
            $table->string('years'); // 0 / <1 / 1-5 / 5+
            $table->integer('level'); // 1〜5の5段階評価
            $table->text('note')->nullable(); // 備考
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_skills');
    }
};
