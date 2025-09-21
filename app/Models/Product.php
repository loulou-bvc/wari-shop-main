<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $table = 'products';
    protected $casts = [
        'promo' => 'boolean',
    ];
    protected $guarded = [];
    public function getFinalPriceAttribute()
    {
        return $this->promo && $this->discounted_price
            ? $this->discounted_price
            : $this->price;
    }
    public function getPromoLabelAttribute()
    {
        if (!$this->promo || !$this->discounted_price) return null;

        $reduction = round(100 - ($this->discounted_price / $this->price * 100));
        return "-{$reduction}%";
    }
    protected $appends = ['final_price'];

}
