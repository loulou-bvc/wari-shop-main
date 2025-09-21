<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class ExternalOrderService
{
    protected string $baseUrl;

    public function __construct()
    {
        $this->baseUrl = rtrim(config('services.fournisseur_api.url'), '/'); // ex: http://host.docker.internal:8000/api
        if (empty($this->baseUrl)) {
            throw new \RuntimeException("services.fournisseur_api.url non défini");
        }
    }

    protected function get(string $endpoint, array $params = [])
    {
        $url = "{$this->baseUrl}/{$endpoint}"; // PAS de /api ici, car déjà dans .env
        $response = Http::get($url, $params);

        if ($response->successful()) {
            return $response->json();
        }

        Log::error("[ExternalOrderService] GET {$endpoint} échoué", [
            'status' => $response->status(),
            'body' => $response->body(),
        ]);

        return null;
    }

    protected function post(string $endpoint, array $data, ?string $token = null)
    {
        $url = "{$this->baseUrl}/{$endpoint}"; // PAS de /api ici
        $request = Http::withHeaders(['Accept' => 'application/json']);

        if ($token) {
            $request = $request->withToken($token);
        }

        $response = $request->post($url, $data);

        if ($response->successful()) {
            return $response->json();
        }

        Log::debug('[HTTP] Payload envoyé au fournisseur', $data);

        Log::error("[ExternalOrderService] POST {$endpoint} échoué", [
            'status' => $response->status(),
            'body' => $response->body(),
        ]);

        return null;
    }

    public function all(array $filters = [])
    {
        return $this->get('orders', $filters);
    }

    public function show($id)
    {
        return $this->get("orders/{$id}");
    }

    public function create(array $data)
    {
        return $this->post('orders', $data);
    }

    public function updateStatus($id, string $status)
    {
        return $this->post("orders/{$id}/status", ['status' => $status]);
    }

    public function delete($id)
    {
        $url = "{$this->baseUrl}/orders/{$id}";
        $response = Http::delete($url);

        return $response->status() === 204;
    }
}
