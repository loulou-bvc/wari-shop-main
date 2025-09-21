<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Services\ExternalDeliveryService;
use Illuminate\Http\Request;

class DeliveryController extends Controller
{
    public function __construct(protected ExternalDeliveryService $deliveries) {}

    public function index(Request $request)
    {
        $deliveries = $this->deliveries->all($request->only(['order_id', 'status']));
        return response()->json(['deliveries' => $deliveries]);
    }

    public function show($id)
    {
        $delivery = $this->deliveries->show($id);

        if (!$delivery || isset($delivery['message'])) {
            return response()->json(['message' => 'Livraison non trouvée.'], 404);
        }

        return response()->json(['delivery' => $delivery]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'order_id' => 'required|integer',
            'delivered_by' => 'required|string',
            'delivery_date' => 'nullable|date',
            'status' => 'required|in:pending,delivered,failed',
            'tracking_number' => 'nullable|string',
        ]);

        $delivery = $this->deliveries->create($validated);

        return response()->json(['delivery' => $delivery], 201);
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'delivered_by' => 'sometimes|string',
            'delivery_date' => 'nullable|date',
            'status' => 'in:pending,delivered,failed',
            'tracking_number' => 'nullable|string',
        ]);

        $delivery = $this->deliveries->update($id, $validated);

        return response()->json(['delivery' => $delivery]);
    }

    public function destroy($id)
    {
        $success = $this->deliveries->delete($id);

        if (! $success) {
            return response()->json(['message' => 'Échec de la suppression.'], 400);
        }

        return response()->json(null, 204);
    }
}


