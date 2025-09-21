<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Payment extends Model
{
    use HasFactory;


    protected $fillable = [
        'user_id',
        'payment_provider',
        'payment_reference',
        'stripe_id',
        'method',
        'amount',
        'currency',
        'status',
        'order_items',
        'order_id',
        'invoice_url',
        'paid_at',
        'cart_id',
    ];

    protected $casts = [
        'paid_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
        'order_items' => 'array',
    ];

    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    // app/Models/Payment.php

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function cart()
    {
        return $this->belongsTo(Cart::class);
    }


}

