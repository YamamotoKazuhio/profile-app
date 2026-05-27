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
        Schema::create('qualification_masters', function (Blueprint $table) {
            $table->id();
            $table->string('type');        // 'driver_license', 'it_qualification', 'other'
            $table->string('category');    // 第一種、第二種、国家資格など
            $table->string('name');        // 普通自動車、基本情報技術者など
            $table->integer('display_order')->default(0);
            $table->timestamps();
        });

        // 既存の qualifications テーブルに有効期限カラムを追加
        Schema::table('qualifications', function (Blueprint $table) {
            $table->foreignId('qualification_master_id')->nullable()->constrained('qualification_masters')->onDelete('cascade');
            $table->date('expiry_date')->nullable(); // 有効期限用
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('qualification_masters');
    }
};
