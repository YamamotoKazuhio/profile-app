<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('it_qualifications', function (Blueprint $table) {
            $table->id();
            $table->string('category');       // 国家資格, ベンダー資格, その他
            $table->string('sub_category');   // 必要に応じて（なければ'-'）
            $table->string('name');           // 資格名
            $table->integer('display_order'); // 表示順
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('it_qualifications');
    }
};
