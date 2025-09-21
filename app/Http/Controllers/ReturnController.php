<?php


namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Services\ExternalReturnService;
use Illuminate\Http\Request;

class ReturnController extends Controller
{
    public function __construct(protected ExternalReturnService $returns) {}

    public function index(Request $request)
    {
        $returns = $this->returns->all($request->only(['status', 'order_item_id']));
        return response()->json(['returns' => $returns]);
    }

    public function show($id)
    {
        $return = $this->returns->show($id);

        if (!$return || isset($return['message'])) {
            return response()->json(['message' => 'Retour non trouvé.'], 404);
        }

        return response()->json(['return' => $return]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'order_item_id' => 'required|integer',
            'quantity' => 'required|integer|min:1',
            'reason' => 'nullable|string',
        ]);

        $return = $this->returns->create([
            ...$validated,
            'status' => 'requested',
        ]);

        return response()->json(['return' => $return], 201);
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:requested,approved,refused,done',
        ]);

        $return = $this->returns->update($id, ['status' => $validated['status']]);

        return response()->json(['return' => $return]);
    }

    public function approve($id)
    {
        $result = $this->returns->approve($id);
        return response()->json(['message' => $result['message'] ?? 'Retour approuvé']);
    }

    public function refuse($id)
    {
        $result = $this->returns->refuse($id);
        return response()->json(['message' => $result['message'] ?? 'Retour refusé']);
    }

    public function cancel($id)
    {
        $result = $this->returns->cancel($id);
        return response()->json(['message' => $result['message'] ?? 'Retour annulé']);
    }

    public function destroy($id)
    {
        $success = $this->returns->delete($id);

        if (!$success) {
            return response()->json(['message' => 'Échec de la suppression.'], 400);
        }

        return response()->json(null, 204);
    }
}

