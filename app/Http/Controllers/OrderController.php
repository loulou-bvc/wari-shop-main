<?php

namespace App\Http\Controllers;

use App\Services\ExternalOrderService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class OrderController extends Controller
{
    public function __construct(protected ExternalOrderService $orders) {}

    /**
     * Liste les commandes de l'utilisateur connecté
     */
    public function index(Request $request)
    {
        $orders = $this->orders->all([
            'status' => $request->get('status'),
            'user_id' => Auth::id(), // utilisé si le fournisseur filtre par user_id
        ]);

        return response()->json(['orders' => $orders]);
    }

    /**
     * Affiche les détails d'une commande fournisseur
     */
    public function show($id)
    {
        $order = $this->orders->show($id);

        if (!$order || isset($order['message'])) {
            return response()->json(['message' => 'Commande introuvable.'], 404);
        }

        return response()->json(['order' => $order]);
    }

    /**
     * Crée une commande fournisseur (appel direct, peu utile si gérée dans Stripe)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|integer',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.unit_price' => 'required|numeric|min:0',
        ]);

        $order = $this->orders->create([
            'items' => $validated['items'],
            'user_id' => Auth::id(),
        ]);

        return response()->json(['order' => $order], 201);
    }

    /**
     * Met à jour le statut d'une commande chez le fournisseur
     */
    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,validated,shipped,cancelled,returned',
        ]);

        $order = $this->orders->updateStatus($id, $validated['status']);

        return response()->json(['order' => $order]);
    }

    /**
     * Supprime une commande fournisseur
     */
    public function destroy($id)
    {
        $success = $this->orders->delete($id);

        if (!$success) {
            return response()->json(['message' => 'Échec de la suppression.'], 400);
        }

        return response()->json(['message' => 'Commande supprimée.'], 204);
    }


}
