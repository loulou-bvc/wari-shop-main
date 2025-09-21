<?php

namespace App\Http\Controllers\Auth;
use App\Models\Cart;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */


// app/Http/Controllers/Auth/AuthenticatedSessionController.php
    // app/Http/Controllers/Auth/AuthenticatedSessionController.php

    public function store(LoginRequest $request)
    {
        $request->authenticate();
        $request->session()->regenerate();

        // Gestion du panier
        Cart::where('session_id', $request->session()->getId())
            ->update(['user_id' => Auth::id(), 'session_id' => null]);

        // Pour les requêtes API (AJAX/axios)
        if ($request->wantsJson()) {
            return response()->json([
                'message' => 'Authentification réussie',
                'user' => Auth::user()
            ]);
        }

        // Pour les requêtes web normales
        return Inertia::location(redirect()->intended($request->input('redirect') ?? '/')->getTargetUrl());
    }
    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect()->intended('/'); // ou '/accueil' selon ton projet

    }
    public function authenticated(Request $request, $user)
    {
        $redirect = $request->query('redirect', route('products.index'));
        return redirect()->intended($redirect);
    }

    // Dans votre AuthenticatedSessionController
    public function apiLogin(LoginRequest $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (!Auth::attempt($credentials)) {
            return response()->json(['message' => 'Identifiants invalides'], 401);
        }

        $request->session()->regenerate();

        return response()->json([
            'message' => 'Authentification réussie',
            'user' => Auth::user(),
            'sanctum_token' => Auth::user()->createToken('api-token')->plainTextToken
        ]);
    }

}
