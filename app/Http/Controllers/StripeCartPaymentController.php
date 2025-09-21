<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Stripe\Stripe;
use Stripe\PaymentIntent;
use App\Jobs\ProcessOrderAfterPaymentJob;

class StripeCartPaymentController extends Controller
{
    public function pay(Request $request)
    {
        $request->validate([
            'cart_id' => 'required|exists:carts,id',
            'payment_method' => 'required|string',
            'currency' => 'required|string|size:3',
        ]);

        if (!Auth::check()) {
            return response()->json(['error' => 'Utilisateur non authentifié'], 401);
        }

        $cart = Cart::with('items')->findOrFail($request->cart_id);

        if ($cart->items->isEmpty()) {
            return response()->json(['error' => 'Panier vide.'], 400);
        }

        // Récupération des produits via l'API fournisseur
        $productService = app(\App\Services\ExternalProductService::class);
        $productIds = $cart->items->pluck('product_id')->all();
        $products = collect($productService->all(['ids' => $productIds]));

        $items = $cart->items->map(function ($item) use ($products) {
            $product = $products->firstWhere('id', $item->product_id);

            // Si promo active, utiliser le prix remisé
            $unitPrice = 0;
            if ($product) {
                $unitPrice = isset($product['promo'], $product['discounted_price']) && $product['promo']
                    ? floatval($product['discounted_price'])
                    : floatval($product['price'] ?? 0);
            }

            return [
                'product_id' => $item->product_id,
                'product_name' => $product['name'] ?? 'Produit inconnu',
                'quantity' => $item->quantity,
                'unit_price' => $unitPrice,
            ];
        })->all();

        $cartTotal = collect($items)->reduce(
            fn ($sum, $i) => $sum + ($i['unit_price'] * $i['quantity']),
            0
        );

        $shippingCost = 0; // Pas de livraison en test

        Stripe::setApiKey(config('services.stripe.secret'));

        $intent = PaymentIntent::create([
            'amount' => intval(($cartTotal + $shippingCost) * 100),
            'currency' => strtolower($request->currency),
            'payment_method_types' => ['card'],
        ]);

        $payment = \App\Models\Payment::create([
            'user_id' => Auth::id(),
            'payment_provider' => 'stripe',
            'payment_reference' => $intent->id,
            'stripe_id' => $intent->id,
            'method' => $request->payment_method,
            'amount' => $cartTotal + $shippingCost,
            'currency' => strtoupper($request->currency),
            'status' => 'pending',
            'order_items' => $items,
            'cart_id' => $cart->id,
        ]);

        return response()->json([
            'client_secret' => $intent->client_secret,
            'payment_id' => $payment->id,
            'cart_total' => round($cartTotal, 2),
            'shipping_cost' => round($shippingCost, 2),
        ]);
    }


    public function status($id)
    {
        $payment = Payment::with('user')->findOrFail($id);

        return response()->json([
            'status' => $payment->status,
            'amount' => $payment->amount,
            'currency' => $payment->currency,
            'order_id' => $payment->order_id,
            'invoice_url' => $payment->invoice_url,
            'paid_at' => $payment->paid_at,
            'user' => [
                'id' => $payment->user->id,
                'name' => $payment->user->name,
                'email' => $payment->user->email,
            ],
        ]);
    }


    public function confirm(Request $request)
    {
        $request->validate([
            'payment_intent_id' => 'required|string',
            'cart_id' => 'nullable|integer|exists:carts,id', // 🔥 ajout cart_id
        ]);

        try {
            \Stripe\Stripe::setApiKey(config('services.stripe.secret'));

            $intent = \Stripe\PaymentIntent::retrieve($request->payment_intent_id);

            if ($intent->status !== 'succeeded') {
                return response()->json(['error' => 'Le paiement n\'est pas encore validé.'], 400);
            }

            $payment = Payment::where('payment_reference', $intent->id)->first();

            if (!$payment) {
                return response()->json(['error' => 'Paiement introuvable.'], 404);
            }

            if ($payment->status === 'paid') {
                return response()->json(['message' => 'Paiement déjà confirmé.']);
            }

            $payment->update([
                'status'   => 'paid',
                'paid_at'  => now(),
                'cart_id'  => $request->cart_id,
            ]);

            $payment->refresh();

            // 🔄 Déclenchement du job
            ProcessOrderAfterPaymentJob::dispatch($payment);

            return response()->json(['message' => 'Paiement confirmé et commande en cours de traitement.']);
        } catch (\Exception $e) {
            Log::error('[StripeCartPaymentController@confirm] ' . $e->getMessage());
            return response()->json(['error' => 'Erreur lors de la confirmation du paiement.'], 500);
        }
    }

}
