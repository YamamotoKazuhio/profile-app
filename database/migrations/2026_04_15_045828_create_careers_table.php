<?php

// database/migrations/xxxx_xx_xx_xxxxxx_create_careers_table.php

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
        Schema::create('careers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('company'); // 会社名/業種
            $table->string('period_start'); // 勤務開始 (YYYY-MM)
            $table->string('period_end'); // 勤務終了 (YYYY-MM)
            $table->string('position'); // 職種・役職
            $table->text('project_name'); // プロジェクト内容
            $table->text('responsibilities'); // 業務内容・使用技術
            $table->string('phase'); // 担当フェーズ
            $table->string('team_size_role'); // チーム規模・役割
            $table->text('achievements')->nullable(); // 成果・実績
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('careers');
    }
};
