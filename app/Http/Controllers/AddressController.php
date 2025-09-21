<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Address;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AddressController extends Controller
{
    public function index()
    {
        $addresses = Auth::user()->addresses()->take(3)->get();
        return response()->json($addresses);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'civility' => 'nullable|in:Mme,M.',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'zip_code' => 'required|string|max:20',
            'city' => 'required|string|max:255',
            'line1' => 'required|string|max:255',
            'line2' => 'nullable|string|max:255',
            'country' => 'nullable|string|max:100',
            'label' => 'nullable|string|max:255',
            'phone' => 'required|string|max:20',
            'company' => 'nullable|string|max:255',
            'delivery_instructions' => 'nullable|string|max:500',
        ]);

        // Valeurs par défaut si non transmises
        $data['civility'] = $data['civility'] ?? 'Mme';
        $data['country'] = $data['country'] ?? 'France';
        $data['type'] = 'shipping';
        $data['is_default'] = false;

        $address = Auth::user()->addresses()->create($data);

        return response()->json([
            'message' => 'Adresse ajoutée avec succès.',
            'address' => $address,
        ], 201);
    }


    public function update(Request $request, Address $address)
    {
        $this->authorize('update', $address);

        $data = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'zip_code' => 'required|string|max:20',
            'city' => 'required|string|max:255',
            'line1' => 'required|string|max:255',
            'line2' => 'nullable|string|max:255',
            'country' => 'required|string|max:100',
            'label' => 'nullable|string|max:255',
            'phone' => 'required|string|max:20',
            'company' => 'nullable|string|max:255',
            'delivery_instructions' => 'nullable|string|max:500',
            'is_default' => 'boolean',
        ]);

        if ($data['is_default'] ?? false) {
            Auth::user()->addresses()->where('type', $address->type)->update(['is_default' => false]);
        }

        $address->update($data);

        return response()->json([
            'message' => 'Adresse mise à jour.',
            'address' => $address,
        ]);
    }

    public function destroy(Address $address)
    {
        if ($address->user_id !== auth()->id()) {
            return response()->json(['message' => 'Non autorisé.'], 403);
        }

        $address->delete();

        return response()->json(['message' => 'Adresse supprimée.'], 204);
    }

    public function setDefault(Address $address)
    {
        if ($address->user_id !== auth()->id()) {
            return response()->json(['message' => 'Non autorisé.'], 403);
        }

        Auth::user()->addresses()->where('type', $address->type)->update(['is_default' => false]);
        $address->update(['is_default' => true]);

        return response()->json([
            'message' => 'Adresse définie comme principale.',
            'address' => $address,
        ]);
    }
}

