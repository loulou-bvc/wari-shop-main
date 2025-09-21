<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\PromoCode;

class CodePromoSeeder extends Seeder
{
    public function run(): void
    {
        PromoCode::create([
            'code' => 'TEST10',
            'type' => 'percentage',
            'value' => 10,
            'usage_limit' => 100
        ]);
    }
}
