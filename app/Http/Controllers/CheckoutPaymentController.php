<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CheckoutPaymentController extends Controller
{
    public function index()
    {
        $cart = Auth::user()->cart()->with('items.product')->first();

        $cartTotal = $cart?->items->sum(function ($item) {
            return $item->quantity * ($item->product->discounted_price ?? $item->product->price);
        }) ?? 0;

        $shippingCost = 9.90; // valeur fixe pour l’instant

        return Inertia::render('Checkout/PaymentPage', [
            'cartTotal' => $cartTotal,
            'shippingCost' => $shippingCost,
        ]);
    }
}
