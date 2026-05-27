<?php

// database/migrations/xxxx_xx_xx_xxxxxx_create_profiles_table.php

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
        Schema::create('profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('employee_number')->nullable(); // 社員番号
            $table->date('hired_date')->nullable();        // 入社年月日
            $table->string('department')->nullable();      // 所属
            $table->string('name'); // 氏名（または「非公表」）
            $table->string('kana'); // よみがな
            $table->integer('age')->nullable();
            $table->string('location_type'); // domestic / overseas
            $table->string('location')->nullable(); // 郵便番号からの住所または国名
            $table->text('photo_path')->nullable(); // 顔写真のパス
            $table->text('hobbies')->nullable();
            $table->text('specialties')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('profiles');
    }
};
