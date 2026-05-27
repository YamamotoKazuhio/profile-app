<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'is_admin',
        'full_name', 'furigana', 'employee_number', 'department', 'joined_date'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * プロフィールとのリレーション（1対1）
     */
    public function profile()
    {
        return $this->hasOne(Profile::class);
    }

    /**
     * スキルとのリレーション（1対多）
     */
    public function skills()
    {
        return $this->hasMany(UserSkill::class);
    }

    /**
     * 資格とのリレーション（1対多）
     */
    //public function qualifications()
    //{
    //    return $this->hasMany(Qualification::class);
    //}

    /**
     * 運転免許との多対多リレーション
     */
    public function driveLicenses()
    {
        // 第二引数は中間テーブル名です。適宜実際のテーブル名（例: drive_license_user）に変更してください
        return $this->belongsToMany(DriveLicense::class, 'drive_license_user');
    }

    /**
     * IT資格との多対多リレーション
     */
    public function itQualifications()
    {
        return $this->belongsToMany(ItQualification::class, 'it_qualification_user');
    }

    /**
     * その他の資格・免許との多対多リレーション
     */
    public function otherQualifications()
    {
        return $this->belongsToMany(OtherQualification::class, 'other_qualification_user');
    }

    /**
     * 職務経歴とのリレーション（1対多）
     */
    public function careers()
    {
        return $this->hasMany(Career::class);
    }

    // ユーザーデータの削除
    protected static function booted()
    {
        static::deleting(function ($user) {
            // ユーザーが削除される前に、関連データをすべて削除する
            $user->profile()->delete();
            $user->skills()->delete();
            //$user->qualifications()->delete();
            $user->careers()->delete();
        });
    }
}
