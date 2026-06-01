<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
   /**
     * マイグレーション実行時の処理 (カラムの削除)
     */
    public function up(): void
    {
        Schema::table('other_qualifications', function (Blueprint $table) {
            // SQLiteなどのテスト環境や、外部キーが存在しない場合のエラーを防ぐ
            if (DB::getDriverName() !== 'sqlite') {
                try {
                    $table->dropForeign(['user_id']);
                } catch (\Exception $e) {
                    // 外部キーが存在しなくてもエラーを無視して進む
                }
            }
            
            $table->dropColumn('user_id');
        });
    }

    /**
     * ���[���o�b�N�i���ɖ߂��j���̏���
     */
    public function down(): void
    {
        Schema::table('other_qualifications', function (Blueprint $table) {
            // �������ɖ߂��ꍇ�́A�ēx�J�����ƊO���L�[���쐬����
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('cascade');
        });
    }};
