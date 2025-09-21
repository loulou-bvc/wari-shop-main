<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Order;
use App\Models\User;
use App\Models\Address;

class OrderFactory extends Factory
{
    protected $model = Order::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'billing_address_id' => Address::factory(),
            'shipping_address_id' => Address::factory(),
            'total' => $this->faker->randomFloat(2, 20, 999),
        ];
    }
}
