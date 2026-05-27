<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Qualification extends Model
{
   protected $fillable = [
        'user_id',
        'qualification_master_id', // これが必須！
        'name',
        'category',
        'acquisition_date',
        'note',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function master()
    {
        return $this->belongsTo(QualificationMaster::class, 'qualification_master_id');
    }
}
