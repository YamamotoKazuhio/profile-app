<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QualificationMaster extends Model
{
    use HasFactory;

    // 一括割り当てを許可する項目
    protected $fillable = [
        'type',
        'category',
        'sub_category',
        'name',
        'display_order'
    ];
}