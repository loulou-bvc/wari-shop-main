<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Product;

class ProductFactory extends Factory
{
    protected $model = Product::class;

    public function definition(): array
    {
        return [
            'name' => $this->faker->words(3, true),
            'description' => $this->faker->paragraph(),
            'price' => $this->faker->randomFloat(2, 10, 999),
            'sku' => strtoupper($this->faker->bothify('SKU-###??')),
            'image_url' => $this->faker->imageUrl(600, 400, 'interior', true),
        ];
    }
}
