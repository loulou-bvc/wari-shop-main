<?php

 namespace App\Http\Controllers;

 use App\Models\Product;
 use Inertia\Inertia;

 class HomeController extends Controller
 {
     public function index()
     {
         $products = Product::inRandomOrder()->take(8)->get(); // 8 produits aléatoires pour simuler les bestsellers

         return Inertia::render('Home', [
             'products' => $products,
         ]);
     }
 }
