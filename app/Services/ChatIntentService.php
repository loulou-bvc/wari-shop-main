<?php

namespace App\Services;

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;

class ChatIntentService
{
    protected string $baseUrl = 'http://host.docker.internal:8080/api';

    protected array $intents = [
        'promos' => [
            'keywords' => ['promo', 'promotion', 'réduction', 'soldes'],
            'handler' => 'getPromos',
        ],
        'best_sellers' => [
            'keywords' => ['meilleures ventes', 'top ventes', 'populaire', 'succès'],
            'handler' => 'getBestSellers',
        ],
        'last_order' => [
            'keywords' => ['ma commande', 'où est ma commande', 'suivi commande', 'statut commande'],
            'handler' => 'getLastOrder',
        ],
        'facture' => [
            'keywords' => ['facture', 'reçu', 'télécharger facture'],
            'handler' => 'getInvoiceLink',
        ],
        'retour' => [
            'keywords' => ['retour', 'je veux retourner', 'retourner produit', 'produit retourné'],
            'handler' => 'getLastReturn',
        ],
        'livraison' => [
            'keywords' => ['livraison', 'suivi livraison', 'mon colis', 'colis', 'transporteur'],
            'handler' => 'getDeliveryStatus',
        ],
        'ajout_wishlist' => [
            'keywords' => ['ajouter à ma wishlist', 'mettre dans mes favoris', 'garder pour plus tard'],
            'handler' => 'addToWishlist',
        ],
        'recherche' => [
            'keywords' => ['je cherche', 'trouver', 'avez-vous', 'produit'],
            'handler' => 'searchProduct',
        ],
        'aide' => [
            'keywords' => ['comment', 'aide', 'aider', 'fonctionnement', 'besoin d\'aide'],
            'handler' => 'showHelp',
        ],
    ];

    public function detect(string $prompt): ?string
    {
        $prompt = strtolower($prompt);
        foreach ($this->intents as $key => $data) {
            foreach ($data['keywords'] as $word) {
                if (str_contains($prompt, $word)) {
                    return $key;
                }
            }
        }
        return null;
    }

    public function handleIntent(string $intent, ?string $prompt = null): ?string
    {
        $user = Auth::user();
        if (!$user) return "🔒 Veuillez vous connecter pour utiliser cette fonctionnalité.";

        $token = request()->bearerToken();
        if (!$token) return "🔑 Vous êtes connecté mais aucun token d’accès n’a été généré. Veuillez vous reconnecter.";

        try {
            if (isset($this->intents[$intent])) {
                $handler = $this->intents[$intent]['handler'];
                if (method_exists($this, $handler)) {
                    return $this->$handler($token, $prompt);
                }
            }
        } catch (\Throwable $e) {
            \Log::error('[ChatIntent Error]', ['intent' => $intent, 'message' => $e->getMessage()]);
            return "❌ Une erreur est survenue.";
        }

        return null;
    }

    protected function getPromos(): string
    {
        $res = Http::get("{$this->baseUrl}/products/promos");

        if (!$res->successful()) return "Erreur lors de la récupération des promotions.";

        $products = $res->json();
        if (empty($products)) return "🎉 Aucun produit en promotion actuellement.";

        return "🔥 Promotions du moment :\n" .
            collect($products)->take(5)->map(fn($p) => "- {$p['name']} à {$p['price']}€")->implode("\n");
    }

    protected function getBestSellers(): string
    {
        $res = Http::get("{$this->baseUrl}/products/best-sellers");

        if (!$res->successful()) return "Erreur lors de la récupération des meilleures ventes.";

        $products = $res->json();
        return "🏆 Meilleures ventes :\n" .
            collect($products)->take(5)->map(fn($p) => "- {$p['name']} ({$p['price']}€)")->implode("\n");
    }

    protected function getLastOrder(string $token): string
    {
        $res = Http::withToken($token)->get("{$this->baseUrl}/orders");

        if (!$res->successful()) return "Impossible de récupérer vos commandes.";

        $orders = data_get($res->json(), 'orders.data', []);
        $order = collect($orders)->first();

        return $order
            ? "📦 Votre dernière commande (réf: {$order['reference']}) est : *{$order['status']}* pour {$order['total_price']}€."
            : "Vous n'avez pas encore passé de commande.";
    }

    protected function getInvoiceLink(string $token, ?string $prompt = null): string
    {
        if (!$prompt) {
            return "🧾 Veuillez me donner l’ID ou la référence de la commande dont vous souhaitez la facture.";
        }

        preg_match('/\b(\d{1,4}|[A-Z0-9]{6,})\b/i', $prompt, $matches);
        $identifier = $matches[1] ?? null;
        if (!$identifier) {
            return "❓ Je n’ai pas compris de quelle commande vous parlez. Veuillez préciser l'ID ou la référence.";
        }

        $res = Http::withToken($token)->get("{$this->baseUrl}/orders");
        if (!$res->successful()) return "❌ Erreur lors de la récupération des commandes.";

        $orders = collect(data_get($res->json(), 'orders.data', []));
        $order = $orders->first(fn($o) =>
            strval($o['id']) === $identifier || strtolower($o['reference']) === strtolower($identifier)
        );

        return $order
            ? "📄 Facture pour la commande *{$order['reference']}* : {$this->baseUrl}/invoices/{$order['id']}/view"
            : "❌ Aucune commande trouvée pour « {$identifier} ».";
    }

    protected function getLastReturn(string $token): string
    {
        $res = Http::withToken($token)->get("{$this->baseUrl}/returns");

        if (!$res->successful()) return "Erreur lors de la récupération des retours.";

        $retours = $res->json();
        $retour = collect($retours)->first();

        return $retour
            ? "↩️ Retour #{$retour['id']} en cours (statut : {$retour['status']}) pour l’article #{$retour['order_item_id']}."
            : "Aucun retour actif enregistré.";
    }

    protected function getDeliveryStatus(string $token): string
    {
        $res = Http::withToken($token)->get("{$this->baseUrl}/deliveries");

        if (!$res->successful()) return "Erreur lors de la récupération des livraisons.";

        $delivery = collect($res->json())->first();
        return $delivery
            ? "🚚 Livraison prévue le {$delivery['expected_date']} via {$delivery['carrier']} (statut : {$delivery['status']})."
            : "Aucune livraison en cours.";
    }

    protected function addToWishlist(string $token, ?string $prompt = null): string
    {
        return "🔖 Pour ajouter un article à votre wishlist, ouvrez sa fiche et cliquez sur l’icône cœur ❤️.";
    }

    protected function searchProduct(string $token, ?string $prompt = null): string
    {
        if (!$prompt) return "🔎 Quel produit cherchez-vous ?";
        $query = urlencode($prompt);
        return "🔍 Vous pouvez rechercher ici : {$this->baseUrl}/search/api?q={$query}";
    }

    protected function showHelp(): string
    {
        return "🧠 Je peux vous aider avec : *promotions*, *commandes*, *livraisons*, *factures*, *retours*, etc.\nEssayez par exemple : *“Où est ma commande ?”*";
    }
}
