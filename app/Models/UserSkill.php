<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserSkill extends Model
{
    use HasFactory;

    protected $table = 'user_skills';

    protected $fillable = [
        'user_id',
        'skill_master_id', // マスタと紐付けるID
        'category',
        'subcategory',
        'skill_name',
        'level',
        'years',
        'note',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // 紐付いているマスタ情報を取得できるようにする
    public function master()
    {
        return $this->belongsTo(SkillMaster::class, 'skill_master_id');
    }
}