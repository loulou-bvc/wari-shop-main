<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\ExternalProductService;

class SearchApiController extends Controller
{
    public function index(Request $request, ExternalProductService $external)
    {
        $query = $request->get('q');

        $products = [];
        if ($query && strlen($query) >= 2) {
            $products = $external->all(['name' => $query]);
        }

        return response()->json([
            'suggestions' => [], // Si tu veux les ajouter plus tard
            'products' => $products ?? [],
            'categories' => [], // À remplacer si tu veux lier les vraies catégories
        ]);
    }
}
