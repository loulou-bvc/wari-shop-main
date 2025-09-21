<?php

namespace App\Http\Controllers;

use App\Models\Newsletter;
use Illuminate\Http\Request;
use App\Mail\NewsletterWelcome;
use Illuminate\Support\Facades\Mail;

class NewsletterController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email|unique:newsletters,email',
            'rgpd' => 'accepted',
        ]);

        // ✅ Création
        Newsletter::create([
            'email' => $validated['email'],
        ]);

        // ✅ Envoi du mail de bienvenue
        Mail::to($validated['email'])->send(new NewsletterWelcome());

        // ✅ Redirection propre
        return to_route('newsletter.confirmation');
    }
}
