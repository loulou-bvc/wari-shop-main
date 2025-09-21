<?php

namespace App\Http\Controllers;

use App\Models\Address;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AccountAddressController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        return Inertia::render('Account/AddressesPage', [
            'addresses' => $user->addresses()->latest()->take(3)->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'civility' => 'required|in:Mme,M.',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'zip_code' => 'required|string|max:20',
            'city' => 'required|string|max:255',
            'line1' => 'required|string|max:255',
            'line2' => 'nullable|string|max:255',
            'country' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'company' => 'nullable|string|max:255',
            'delivery_instructions' => 'nullable|string|max:500',
        ]);

        $user = Auth::user();

        // Empêcher plus de 3 adresses maximum
        if ($user->addresses()->count() >= 3) {
            return redirect()->back()->withErrors(['limit' => 'Vous ne pouvez pas avoir plus de 3 adresses.']);
        }

        $user->addresses()->create(array_merge($validated, [
            'type' => 'shipping',
            'is_default' => $user->addresses()->count() == 0, // 1ère adresse = par défaut
        ]));

        return redirect()->route('account.addresses')->with('success', 'Adresse ajoutée avec succès.');
    }

    public function destroy(Address $address)
    {
        $user = Auth::user();

        if ($address->user_id !== $user->id) {
            abort(403);
        }

        $address->delete();

        return redirect()->route('account.addresses')->with('success', 'Adresse supprimée.');
    }
    public function setDefault(Address $address)
    {
        $this->authorize('update', $address); // ou vérification manuelle

        $user = auth()->user();

        // Toutes les autres adresses deviennent non par défaut
        $user->addresses()->update(['is_default' => false]);

        // Celle-ci devient par défaut
        $address->update(['is_default' => true]);

        return back()->with('success', 'Adresse définie comme principale.');
    }
}
