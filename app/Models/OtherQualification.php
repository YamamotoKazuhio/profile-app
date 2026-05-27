<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OtherQualification extends Model
{
    use HasFactory;

    // データベースへの保存を許可するカラムを指定します
    protected $fillable = [
        'id',
        'name',
	'category',
        'acquired_date',
    ];
}