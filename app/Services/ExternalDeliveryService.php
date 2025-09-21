<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class ExternalDeliveryService
{
    protected string $baseUrl;

    public function __construct()
    {
        $this->baseUrl = config('services.external_api.url');
    }

    public function all($filters = [])
    {
        return Http::get("{$this->baseUrl}/api/deliveries", $filters)->json();
    }

    public function show($id)
    {
        return Http::get("{$this->baseUrl}/api/deliveries/{$id}")->json();
    }

    public function create(array $data)
    {
        return Http::post("{$this->baseUrl}/api/deliveries", $data)->json();
    }

    public function update($id, array $data)
    {
        return Http::patch("{$this->baseUrl}/api/deliveries/{$id}", $data)->json();
    }

    public function delete($id)
    {
        return Http::delete("{$this->baseUrl}/api/deliveries/{$id}")->status() === 204;
    }
}
