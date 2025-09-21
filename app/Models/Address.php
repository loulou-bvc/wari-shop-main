<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Address extends Model
{
    use HasFactory;

    protected $table = 'addresses';


    protected $fillable = [
        'user_id',
        'type',
        'label', // <= ajouté ici
        'first_name',
        'last_name',
        'civility',
        'zip_code',
        'city',
        'line1',
        'line2',
        'country',
        'phone',
        'company',
        'delivery_instructions',
        'is_default',
    ];

    protected $guarded = [];
}
