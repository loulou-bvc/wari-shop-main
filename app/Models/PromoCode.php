<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PromoCode extends Model
{
    protected $fillable = [
        'code',
        'type',
        'value',
        'valid_until',
        'usage_limit',
        'used_count'
    ];

    protected $casts = [
        'valid_until' => 'datetime',
    ];
}
