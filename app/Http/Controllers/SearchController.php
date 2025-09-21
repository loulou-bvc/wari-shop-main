<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Services\ExternalProductService;
use App\Services\ExternalCategoryService;

class SearchController extends Controller
{
    public function __construct(
        protected ExternalProductService $products,
        protected ExternalCategoryService $categories
    ) {}

    public function index(Request $request)
    {
        $q = $request->input('q', '');

        // suggestions statiques (tu peux les adapter dynamiquement si besoin)
        $suggestions = [
            "Canapé en promo",
            "Canapé convertible",
            "Canapé maisons du monde",
        ];

        // Recherche produits via l'API externe (filtre `name`)
        $productsResult = $this->products->all([
            'name'     => $q,
            'per_page' => 5,
        ]);
        // Si l'API renvoie { data: [...] }
        $products = isset($productsResult['data'])
            ? $productsResult['data']
            : (is_array($productsResult) ? $productsResult : []);

        // Recherche catégories via l'API externe
        $categories = $this->categories->searchByName($q, 5);

        return response()->json([
            'suggestions' => $suggestions,
            'products'    => $products,
            'categories'  => $categories,
        ]);
    }
}

