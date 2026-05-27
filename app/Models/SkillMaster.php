<?php

// app/Models/SkillMaster.php

namespace App\Models;

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SkillMaster extends Model
{
    use HasFactory;

    protected $table = 'skill_masters';

    protected $fillable = ['category', 'subcategory', 'skill_name', 'display_order'];

    /**
     * このマスタ項目を選択している全ユーザーの実績を取得
     */
    public function usersSkills()
    {
        return $this->hasMany(Skill::class, 'skill_master_id');
    }
}