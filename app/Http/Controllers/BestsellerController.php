<?php

namespace App\Http\Controllers;

use App\Services\ExternalProductService;
use Inertia\Inertia;

class BestsellerController extends Controller
{
    protected ExternalProductService $products;

    public function __construct(ExternalProductService $products)
    {
        $this->products = $products;
    }

    public function index()
    {
        // Récupère un array directement depuis l'API externe
        $bestsellers = $this->products->bestSellers();

        // Passe-le tel quel à Inertia : React recevra bien un Array
        return Inertia::render('Bestsellers', [
            'products' => $bestsellers,
        ]);
    }
}
