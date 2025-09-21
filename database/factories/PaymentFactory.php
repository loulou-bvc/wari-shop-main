<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Payment;
use App\Models\Order;

class PaymentFactory extends Factory
{
    protected $model = Payment::class;

    public function definition(): array
    {
        return [
            'order_id' => Order::factory(),
            'amount' => $this->faker->randomFloat(2, 10, 500),
            'status' => $this->faker->randomElement(['pending', 'paid', 'failed']),
            'method' => $this->faker->randomElement(['card', 'paypal', 'stripe']),
            'payment_provider' => $this->faker->randomElement(['stripe', 'paypal']),
            'payment_reference' => strtoupper($this->faker->bothify('PAY-########')),
            'currency' => $this->faker->randomElement(['USD', 'EUR', 'GBP']),
            'paid_at' => $this->faker->dateTimeBetween('-1 year', 'now'),
        ];
    }
}
