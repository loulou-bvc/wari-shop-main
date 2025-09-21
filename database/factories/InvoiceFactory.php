<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Invoice;
use App\Models\Order;

class InvoiceFactory extends Factory
{
    protected $model = Invoice::class;

    public function definition(): array
    {
        return [
            'order_id' => Order::factory(),
            'invoice_number' => strtoupper($this->faker->bothify('INV-#####')),
            'pdf_path' => 'invoices/' . $this->faker->uuid . '.pdf',
            'generated_at' => $this->faker->dateTimeBetween('-1 month', 'now'),
        ];
    }
}
