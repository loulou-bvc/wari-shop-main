<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class ExternalProductService
{
    protected string $baseUrl;

    public function __construct()
    {
        $this->baseUrl = config('services.fournisseur_api.url', 'https://api-fournisseur.com/api');
    }

    protected function get(string $endpoint, array $params = [])
    {
        $response = Http::get("{$this->baseUrl}/{$endpoint}", $params);

        if ($response->successful()) {
            return $response->json();
        }

        Log::debug("Appel API fournisseur : {$endpoint}", [
            'params' => $params
        ]);
        // Log et fallback en cas d’échec
        Log::error("Erreur API fournisseur : {$endpoint}", [
            'code' => $response->status(),
            'body' => $response->body(),
        ]);

        return null;
    }

    public function all(array $filters = [])
    {
        // Mapping des paramètres
        $mapped = [];

        // Filtres par IDs
        if (!empty($filters['ids'])) {
            $mapped['ids'] = is_array($filters['ids']) ? implode(',', $filters['ids']) : $filters['ids'];
        }

        // Filtre par nom
        if (!empty($filters['name'])) {
            $mapped['name'] = $filters['name'];
        }

        // Prix min / max
        if (!empty($filters['price_min'])) {
            $mapped['min_price'] = $filters['price_min'];
        }

        if (!empty($filters['price_max'])) {
            $mapped['max_price'] = $filters['price_max'];
        }

        // Promo (à adapter si supporté par le fournisseur)
        if (!empty($filters['promo'])) {
            $mapped['promo'] = 1;
        }

        // Tri
        if (!empty($filters['sort'])) {
            if ($filters['sort'] === 'price_asc') {
                $mapped['sort_by'] = 'price';
                $mapped['sort_dir'] = 'asc';
            } elseif ($filters['sort'] === 'price_desc') {
                $mapped['sort_by'] = 'price';
                $mapped['sort_dir'] = 'desc';
            }
        }

        // Pagination
        if (!empty($filters['page'])) {
            $mapped['page'] = $filters['page'];
        }

        return $this->get('products', $mapped);
    }

    public function show($id)
    {
        return $this->get("products/{$id}");
    }

    public function promos()
    {
        return $this->get('products/promos');
    }

    public function bestSellers(array $params = [])
    {
        return $this->get('products/best-sellers', $params);
    }

    public function notSold()
    {
        return $this->get('products/not-sold');
    }

    public function availability($id, $lang = 'fr')
    {
        return $this->get("products/{$id}/availability", ['lang' => $lang]);
    }

    public function homePreview()
    {
        return $this->get('products/home-preview'); // ⚠️ si l'endpoint existe, sinon adapte
    }

    public function homeProducts()
    {
        return $this->get('products/best-sellers');
    }
}
