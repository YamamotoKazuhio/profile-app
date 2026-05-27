<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ItQualification extends Model
{
    use HasFactory;

    /**
     * 複数代入可能な属性
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'category',      // カテゴリ（国家資格, ベンダー資格など）
        'sub_category',  // サブカテゴリ
        'name',          // 資格名
        'display_order', // 表示順
    ];
}