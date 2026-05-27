<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    use HasFactory;

    // 保存を許可するカラムを指定します
    protected $fillable = [
        'user_id', 
        'name',
        'kana',
        'age',
        'location_type',
        'location',
        'photo_path',   // 画像パスも忘れずに追加
        'hobbies',
        'specialties',
        'employee_number', // 追加
        'hired_date',      // 追加
        'department',      // 追加
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
