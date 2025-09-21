<?php

// app/Models/Bestseller.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Product;

class Bestseller extends Model
{
    protected $fillable = ['product_id'];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}

