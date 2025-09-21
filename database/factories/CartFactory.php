<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Cart;
use App\Models\User;

class CartFactory extends Factory
{
    protected $model = Cart::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'product_id' => $this->faker->numberBetween(1, 100), // Assuming you have 100 products
            'quantity' => $this->faker->numberBetween(1, 5),

        ];
    }
}
