<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class ExternalReturnService
{
    protected string $baseUrl;

    public function __construct()
    {
        $this->baseUrl = config('services.external_api.url');
    }

    public function all($filters = [])
    {
        return Http::get("{$this->baseUrl}/api/returns", $filters)->json();
    }

    public function show($id)
    {
        return Http::get("{$this->baseUrl}/api/returns/{$id}")->json();
    }

    public function create(array $data)
    {
        return Http::post("{$this->baseUrl}/api/returns", $data)->json();
    }

    public function approve($id)
    {
        return Http::post("{$this->baseUrl}/api/returns/{$id}/approve")->json();
    }

    public function refuse($id)
    {
        return Http::post("{$this->baseUrl}/api/returns/{$id}/refuse")->json();
    }

    public function cancel($id)
    {
        return Http::post("{$this->baseUrl}/api/returns/{$id}/cancel")->json();
    }

    public function update($id, array $data)
    {
        return Http::patch("{$this->baseUrl}/api/returns/{$id}", $data)->json();
    }

    public function delete($id)
    {
        return Http::delete("{$this->baseUrl}/api/returns/{$id}")->status() === 204;
    }
}
