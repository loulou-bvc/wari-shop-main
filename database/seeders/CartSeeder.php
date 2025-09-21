<?php

use App\Models\User;
use App\Models\Product;
use App\Models\Cart;
use App\Models\CartItem;
use Illuminate\Database\Seeder;

class CartSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::pluck('id');
        $products = Product::pluck('id');

        if ($users->isEmpty() || $products->isEmpty()) {
            dump('No users or products to seed carts');
            return;
        }

        foreach ($users as $userId) {
            // Chaque utilisateur aura entre 1 et 2 paniers
            foreach (range(1, rand(1, 2)) as $index) {
                $cart = Cart::create([
                    'user_id' => $userId,
                    'name' => "Panier {$index} de l'utilisateur {$userId}",
                    'promo_code_id' => null,
                ]);

                // On y ajoute entre 1 et 4 produits aléatoires
                foreach (range(1, rand(1, 4)) as $_) {
                    CartItem::create([
                        'cart_id' => $cart->id,
                        'product_id' => $products->random(),
                        'quantity' => rand(1, 3),
                    ]);
                }
            }
        }
    }
}
