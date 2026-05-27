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
        Schema::create('drive_licenses', function (Blueprint $table) {
            $table->id();
            $table->string('category');       // 大項目: "1. 第一種運転免許"
            $table->string('sub_category');   // 中項目: "【四輪車・特殊車両・けん引】"
            $table->string('name');           // 小項目: "大型自動車第一種免許"
            $table->integer('display_order'); // 並び順
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('drive_licenses');
    }
};
