<?php

/**
 * app/Models/DriveLicense.php:
 */

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DriveLicense extends Model
{
    protected $fillable = ['category', 'sub_category', 'name', 'display_order'];

    public function users()
    {
        return $this->belongsToMany(User::class, 'drive_license_user');
    }
}
