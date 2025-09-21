<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Services\ExternalProductService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Wishlist;

class ProductController extends Controller
{
    public function __construct(protected ExternalProductService $external) {}

    public function index(Request $request)
    {
        $products = $this->external->all($request->all());

        if ($products === null) {
            return response()->json([
                'error' => 'Erreur lors de la communication avec l\'API fournisseur.',
            ], 500);
        }

        return response()->json($products);
    }


    public function homePreview()
    {
        $list = $this->external->homePreview();

        if (!is_array($list)) {
            return response()->json([
                'error'   => 'Expected array, got ' . gettype($list),
                'payload' => $list,
            ], 500);
        }

        return response()->json($list);
    }

    public function show($id)
    {
        $product = $this->external->show($id);

        if (!$product || isset($product['message'])) {
            return response()->json(['message' => 'Produit non trouvé.'], 404);
        }

        $isInWishlist = Auth::check() && Wishlist::where('user_id', Auth::id())
                ->where('product_id', $id)
                ->exists();

        return response()->json([
            'product' => $product,
            'isInWishlist' => $isInWishlist,
        ]);
    }

    public function promos()
    {
        $products = $this->external->promos();
        return response()->json($products);
    }

    public function bestSellers(Request $request)
    {
        $products = $this->external->bestSellers($request->only(['from', 'to']));
        return response()->json($products);
    }

    public function notSold()
    {
        $products = $this->external->notSold();
        return response()->json($products);
    }

    public function availability(Request $request, $id)
    {
        $availability = $this->external->availability($id, $request->get('lang', 'fr'));
        return response()->json($availability);
    }

    public function homeProducts()
    {
        // Appel à l'API fournisseur pour récupérer les produits en page d'accueil
        $products = $this->external->homeProducts(); // Remplace avec l'appel API approprié
        return response()->json([
            'products' => $products,
            'message' => 'Produits chargés avec succès',
        ]);
    }

}
