<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class ExternalInvoiceService
{
    protected string $baseUrl;

    public function __construct()
    {
        // Ex: http://host.docker.internal:8000/api
        $this->baseUrl = rtrim(config('services.fournisseur_api.url'), '/');

        if (empty($this->baseUrl)) {
            throw new \RuntimeException("services.fournisseur_api.url non défini");
        }
    }

    public function download(int $orderId): string
    {
        return Http::get("{$this->baseUrl}/orders/{$orderId}/invoice")->body();
    }

    public function view(int $orderId): string
    {
        return Http::get("{$this->baseUrl}/orders/{$orderId}/invoice/view")->body();
    }

    public function json(int $orderId): array
    {
        $response = Http::get("{$this->baseUrl}/orders/{$orderId}/invoice/json");

        if ($response->status() === 404 || !$response->ok()) {
            return ['message' => 'Facture non trouvée.'];
        }

        return $response->json();
    }

    public function regenerate(int $orderId): array
    {
        $response = Http::post("{$this->baseUrl}/orders/{$orderId}/invoice");

        if ($response->status() >= 400) {
            return ['message' => 'Erreur de génération de la facture.'];
        }

        return $response->json();
    }
}
