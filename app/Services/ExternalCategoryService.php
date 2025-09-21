<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class ExternalCategoryService
{
    protected string $baseUrl;

    public function __construct()
    {
        $this->baseUrl = config('services.external_api.url');
    }

    /**
     * Recherche des catégories par nom.
     *
     * @param string $name
     * @param int $limit
     * @return array
     */
    public function searchByName(string $name, int $limit = 5): array
    {
        $response = Http::get("{$this->baseUrl}/api/categories", [
            'name'     => $name,
            'per_page' => $limit,
        ]);

        $data = $response->json();
        // si l'API renvoie { data: [...] }
        return isset($data['data']) ? $data['data'] : (is_array($data) ? $data : []);
    }
}
