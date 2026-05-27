<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Career extends Model
{
    protected $fillable = [
        'user_id',
    'company',
    'period_start',
    'period_end',
    'start_at',      // 追加（コントローラーで使用）
    'end_at',        // 追加（コントローラーで使用）
    'position',
    'project_name',
    'responsibilities',
    'phase',
    'team_size_role',
    'achievements',
    'period',
    'business_content',
    'phase_role',
    'work_item',
    'work_items',    // 追加（コントローラーで使用）
    'skill_ids',     // 追加（コントローラーで使用）
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * この職務経歴に関連するスキルを取得
     */
    public function skills(): BelongsToMany
    {
        // 第二引数に中間テーブル名、必要に応じて第三・第四引数に外部キーを指定してください
        // 例: return $this->belongsToMany(Skill::class, 'career_skill', 'career_id', 'skill_id');
        return $this->belongsToMany(Skill::class);
    }
}
