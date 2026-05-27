<?php

// スキル（ユーザーのスキル情報を保存するモデル）
// app/Models/Skill.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Skill extends Model
{
    use HasFactory;

    protected $table = 'user_skills';

    protected $fillable = [
        'user_id',
        'skill_master_id', // マスタのIDを保存するためのカラムを追加してください
        'level',
        'years',
    ];

    /**
     * このスキルを所有するユーザーを取得
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * 紐づくマスタ情報を取得
     */
    public function master()
    {
        // user_skills テーブルの skill_master_id で skill_masters を参照
        return $this->belongsTo(SkillMaster::class, 'skill_master_id');
    }
}