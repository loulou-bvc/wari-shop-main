<?php

namespace App\Jobs;

use App\Models\Payment;
use App\Mail\OrderConfirmationMail;
use App\Services\ExternalOrderService;
use Illuminate\Bus\Queueable;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class ProcessOrderAfterPaymentJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct(public Payment $payment) {}

    public function handle(ExternalOrderService $orders)
    {
        Log::info('[JOB] ▶️ Démarrage du job ProcessOrderAfterPaymentJob', [
            'payment_id' => $this->payment->id,
            'user_id' => $this->payment->user_id,
        ]);

        $user = $this->payment->user;

        Log::info('Préparation de la commande fournisseur', [
            'email' => $user->email,
            'name' => $user->name,
            'order_items' => $this->payment->order_items,
        ]);

        Log::info('Infos pour commande fournisseur', [
            'billing_email' => $user->email,
            'billing_name'  => $user->name,
        ]);

        // Étape 1 : Récupération des adresses
        $billingAddressId = $this->payment->billing_address_id
            ?? $user->addresses()->first()?->id;

        $shippingAddressId = $this->payment->shipping_address_id
            ?? $user->addresses()->first()?->id;

        if (!$shippingAddressId || !$billingAddressId) {
            Log::error('[JOB] ❌ Adresses manquantes pour utilisateur ID ' . $user->id);
            throw new \Exception('Adresse de livraison ou de facturation introuvable.');
        }

        Log::info('[JOB] ✅ Adresses récupérées', [
            'billing_address_id' => $billingAddressId,
            'shipping_address_id' => $shippingAddressId,
        ]);

        // Étape 2 : Création de la commande fournisseur
        $order = $orders->create([
            'items'               => $this->payment->order_items,
            'billing_address_id'  => $billingAddressId,
            'shipping_address_id' => $shippingAddressId,
            'ordered_by'          => $user->id,
            'billing_email'       => $user->email ?? 'no-reply@example.com',
            'billing_name'        => $user->name ?? 'Client inconnu',
        ]);

        if (!isset($order['id'])) {
            Log::error('[JOB] ❌ Échec création commande fournisseur', ['response' => $order]);
            throw new \Exception('Erreur création commande fournisseur.');
        }


        Log::info('[JOB] ✅ Commande fournisseur créée', ['order_id' => $order['id']]);

        $this->payment->order_id = $order['id'];


        $this->payment->save();

        // Étape 3 : Envoi de l'e-mail de confirmation
        Mail::to($user->email)->send(new OrderConfirmationMail($this->payment));
        Log::info('[JOB] ✅ Email de confirmation envoyé à l’utilisateur', ['email' => $user->email]);

        // Étape 4 : Vider le panier associé
        $cart = $this->payment->cart;

        if ($cart) {
            $cart->items()->delete();
            Log::info('[JOB] 🧹 Panier vidé après paiement', ['cart_id' => $cart->id]);
        } else {
            Log::warning('[JOB] ⚠️ Aucun panier trouvé pour ce paiement', ['payment_id' => $this->payment->id]);
        }

        Log::info('[JOB] ✅ Job terminé avec succès', [
            'payment_id' => $this->payment->id,
            'order_id'   => $order['id'],
        ]);
    }
}
