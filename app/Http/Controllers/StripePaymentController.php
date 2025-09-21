<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use App\Services\ExternalOrderService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Stripe\Stripe;
use Stripe\PaymentIntent;

class StripePaymentController extends Controller
{
    public function __construct(protected ExternalOrderService $externalOrders) {}

    public function createPaymentIntent(Request $request)
    {
        $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|integer',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
            'payment_method' => 'required|string',
            'currency' => 'required|string|size:3',
        ]);

        try {
            // 1. Créer la commande chez le fournisseur
            $order = $this->externalOrders->create([
                'items' => $request->items,
                'user_id' => auth()->id(),
            ]);

            if (!isset($order['id'])) {
                return response()->json(['error' => 'Échec de la création de la commande fournisseur.'], 500);
            }

            $orderId = $order['id'];
            $amount = array_reduce($request->items, function ($total, $item) {
                return $total + ($item['unit_price'] * $item['quantity']);
            }, 0);

            // 2. Créer le PaymentIntent Stripe
            Stripe::setApiKey(config('services.stripe.secret'));

            $intent = PaymentIntent::create([
                'amount' => intval($amount * 100),
                'currency' => strtolower($request->currency),
                'payment_method_types' => ['card'],
                'metadata' => [
                    'external_order_id' => $orderId
                ],
            ]);

            // 3. Enregistrer le paiement localement
            $payment = Payment::create([
                'order_id' => $orderId,
                'method' => $request->payment_method,
                'payment_provider' => 'stripe',
                'payment_reference' => $intent->id,
                'stripe_id' => $intent->id,
                'amount' => $amount,
                'currency' => strtoupper($request->currency),
                'status' => 'pending',
            ]);

            return response()->json([
                'clientSecret' => $intent->client_secret,
                'payment' => $payment,
                'external_order' => $order,
            ]);
        } catch (\Exception $e) {
            Log::error('[StripePaymentController] Erreur : ' . $e->getMessage());
            return response()->json(['error' => 'Erreur lors du traitement du paiement.'], 500);
        }
    }

    public function confirmAndProcess(Request $request)
    {
        $request->validate([
            'payment_intent_id' => 'required|string',
        ]);

        try {
            Stripe::setApiKey(config('services.stripe.secret'));

            $intent = PaymentIntent::retrieve($request->payment_intent_id);

            if ($intent->status !== 'succeeded') {
                return response()->json(['error' => 'Le paiement n\'est pas encore validé.'], 400);
            }

            $payment = Payment::where('payment_reference', $intent->id)->first();

            if (!$payment) {
                return response()->json(['error' => 'Paiement introuvable.'], 404);
            }

            $payment->update([
                'status' => 'paid',
                'paid_at' => now(),
            ]);

            return response()->json([
                'message' => 'Paiement confirmé.',
                'payment' => $payment
            ]);
        } catch (\Exception $e) {
            Log::error('[Stripe Confirm] ' . $e->getMessage());
            return response()->json(['error' => 'Erreur lors de la confirmation du paiement.'], 500);
        }
    }
}
