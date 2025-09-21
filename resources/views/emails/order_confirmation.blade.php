<h1>Merci pour votre commande !</h1>
<p>Bonjour {{ $user->name }},</p>
<p>Votre commande a bien été reçue et est en cours de traitement.</p>

<p>Montant payé : <strong>{{ number_format($payment->amount, 2) }} {{ $payment->currency }}</strong></p>

@if($payment->invoice_url)
    <p>Vous pouvez consulter votre facture ici : <a href="{{ $payment->invoice_url }}">télécharger la facture</a></p>
@endif

<p>À très bientôt sur notre boutique !</p>
