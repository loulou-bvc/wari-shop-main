<?php

namespace App\Http\Controllers;

use App\Models\Address;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class TempAddressController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'label' => 'nullable|string|max:255',
            'civility' => 'nullable|in:Mme,M.',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'zip_code' => 'required|string|max:20',
            'city' => 'required|string|max:255',
            'line1' => 'required|string|max:255',
            'line2' => 'nullable|string|max:255',
            'country' => 'nullable|string|max:100',
            'phone' => 'required|string|max:20',
            'company' => 'nullable|string|max:255',
            'delivery_instructions' => 'nullable|string|max:500',
        ]);

        $data['type'] = 'shipping';
        $data['is_default'] = false;
        $data['country'] = $data['country'] ?? 'France';

        // Adresse temporaire sans lien avec un utilisateur
        $address = new Address($data);
        $address->user_id = null;
        $address->save();

        return response()->json([
            'message' => 'Adresse temporaire créée.',
            'address' => $address,
        ], 201);
    }
}

