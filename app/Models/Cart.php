<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Cart extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'user_id',
        'session_id',
        'promo_code_id',
    ];

    public function shippingAddress()
    {
        return $this->belongsTo(Address::class, 'shipping_address_id');
    }


    // === Relations ===

    public function items()
    {
        return $this->hasMany(CartItem::class);
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }


    public function promoCode()
    {
        return $this->belongsTo(PromoCode::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // === Scopes (facultatifs mais utiles) ===

    public function scopeForUser($query, $userId)
    {
        return $query->where('user_id', $userId);
    }

    public function scopeForSession($query, $sessionId)
    {
        return $query->where('session_id', $sessionId);
    }

    // === Accessors (si tu veux afficher un nom complet par ex) ===

    public function getLabelAttribute()
    {
        return $this->name . ' (#' . $this->id . ')';
    }
}

