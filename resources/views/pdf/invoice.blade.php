<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Facture #{{ $order->reference }}</title>
    <style>
        body { font-family: sans-serif; font-size: 14px; color: #333; }
        h1 { font-size: 22px; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        th { background-color: #f5f5f5; }
        .total { text-align: right; font-weight: bold; }
        .header { margin-bottom: 30px; }
    </style>
</head>
<body>
<div class="header">
    <h1>🧾 Facture</h1>
    <p><strong>Référence commande :</strong> {{ $order->reference }}</p>
    <p><strong>Date :</strong> {{ \Carbon\Carbon::parse($order->created_at)->format('d/m/Y') }}</p>
    <p><strong>Client :</strong> {{ $order->billing_name }} ({{ $order->billing_email }})</p>
</div>

<h2>Détails de la commande</h2>
<table>
    <thead>
    <tr>
        <th>Produit</th>
        <th>Quantité</th>
        <th>Prix unitaire</th>
        <th>Total</th>
    </tr>
    </thead>
    <tbody>
    @foreach($order->items as $item)
        <tr>
            <td>{{ $item->product->name ?? 'Produit #' . $item->product_id }}</td>
            <td>{{ $item->quantity }}</td>
            <td>{{ number_format($item->unit_price, 2, ',', ' ') }} €</td>
            <td>{{ number_format($item->total_price, 2, ',', ' ') }} €</td>
        </tr>
    @endforeach
    <tr>
        <td colspan="3" class="total">Total TTC</td>
        <td>{{ number_format($order->total_price, 2, ',', ' ') }} €</td>
    </tr>
    </tbody>
</table>

<p style="margin-top: 40px;">Merci pour votre commande 🛒</p>
</body>
</html>
