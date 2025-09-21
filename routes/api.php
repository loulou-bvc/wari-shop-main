<?php

use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\ReturnController;
use App\Http\Controllers\StripeCartPaymentController;
use App\Http\Controllers\TempAddressController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AddressController;
use App\Http\Controllers\WishlistController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\DeliveryController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\StripePaymentController;




Route::prefix('products')->group(function () {
    Route::get('/', [ProductController::class, 'index']);
    Route::get('/promos', [ProductController::class, 'promos']);
    Route::get('/best-sellers', [ProductController::class, 'bestSellers']);
    Route::get('/not-sold', [ProductController::class, 'notSold']);
    Route::get('/{id}/availability', [ProductController::class, 'availability']);
    Route::get('/home-preview', [ProductController::class, 'homePreview']);
    Route::get('/{id}', [ProductController::class, 'show']);
});

Route::prefix('wishlist')->middleware('auth:sanctum')->group(function () {
    Route::get('/', [WishlistController::class, 'index']);
    Route::post('/toggle', [WishlistController::class, 'toggle']);
    Route::get('/count', [WishlistController::class, 'count']);
    Route::post('/move-to-cart/{productId}', [WishlistController::class, 'moveToCart']);
});


Route::prefix('orders')->middleware('auth:sanctum')->group(function () {
    Route::get('/', [OrderController::class, 'index']);
    Route::post('/', [OrderController::class, 'store']);
    Route::get('/{id}', [OrderController::class, 'show']);
    Route::put('/{id}', [OrderController::class, 'update']);
    Route::delete('/{id}', [OrderController::class, 'destroy']);
});

Route::prefix('returns')->middleware('auth:sanctum')->group(function () {
    Route::get('/', [ReturnController::class, 'index']);
    Route::get('/{id}', [ReturnController::class, 'show']);
    Route::post('/', [ReturnController::class, 'store']);
    Route::put('/{id}', [ReturnController::class, 'update']);
    Route::delete('/{id}', [ReturnController::class, 'destroy']);

    Route::post('/{id}/approve', [ReturnController::class, 'approve']);
    Route::post('/{id}/refuse', [ReturnController::class, 'refuse']);
    Route::post('/{id}/cancel', [ReturnController::class, 'cancel']);
});

Route::prefix('deliveries')->middleware('auth:sanctum')->group(function () {
    Route::get('/', [DeliveryController::class, 'index']);
    Route::get('/{id}', [DeliveryController::class, 'show']);
    Route::post('/', [DeliveryController::class, 'store']);
    Route::put('/{id}', [DeliveryController::class, 'update']);
    Route::delete('/{id}', [DeliveryController::class, 'destroy']);
});


Route::prefix('invoices')->middleware('auth:sanctum')->group(function () {
    Route::get('/{orderId}/download', [InvoiceController::class, 'download'])->name('api.invoices.download');
    Route::get('/{orderId}/view', [InvoiceController::class, 'view']);
    Route::get('/{orderId}/json', [InvoiceController::class, 'json']);
    Route::post('/{orderId}/regenerate', [InvoiceController::class, 'regenerate']);
});

// 🔒 Routes protégées par Sanctum
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/addresses', [AddressController::class, 'index']);
    Route::post('/addresses', [AddressController::class, 'store']);
    Route::put('/addresses/{address}', [AddressController::class, 'update']);
    Route::delete('/addresses/{address}', [AddressController::class, 'destroy']);
    Route::post('/addresses/{address}/default', [AddressController::class, 'setDefault']);
});

Route::post('/addresses/temp', [TempAddressController::class, 'store']);


Route::get('/home-products', [App\Http\Controllers\ProductController::class, 'homeProducts']);


Route::prefix('carts')->middleware('auth:sanctum')->group(function () {
    Route::get('/', [CartController::class, 'index'])->name('cart.index');
    Route::post('/', [CartController::class, 'store'])->name('cart.store');
    Route::get('/{cartId}', [CartController::class, 'show'])->name('cart.show');
    Route::post('/{cartId}/add/{productId}', [CartController::class, 'add'])->name('cart.add');
    Route::put('/update/{productId}', [CartController::class, 'update'])->name('cart.update');
    Route::delete('/{cart}/remove/{product}', [CartController::class, 'remove']);
    Route::delete('/clear', [CartController::class, 'clear'])->name('cart.clear');
    Route::post('/apply-promo', [CartController::class, 'applyPromo'])->name('cart.promo');
    Route::delete('/remove-promo', [CartController::class, 'removePromo'])->name('cart.removePromo');
    Route::post('/merge', [CartController::class, 'merge'])->name('cart.merge');
});

Route::middleware('auth:sanctum')->get('/carts', [CartController::class, 'all']);


// routes/api.php
Route::post('/sanctum/login', [AuthenticatedSessionController::class, 'apiLogin']);

use App\Http\Controllers\AuthController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);



Route::middleware('auth:sanctum')->get('/me', function (Request $request) {
    return response()->json($request->user());
});

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/search/api', [\App\Http\Controllers\SearchApiController::class, 'index'])->name('search.api');


Route::middleware('auth:sanctum')->group(function () {

    // 📄 Liste toutes les wishlists de l’utilisateur
    Route::get('/wishlists', [WishlistController::class, 'index']);

    // 📄 Affiche le contenu d’une wishlist précise
    Route::get('/wishlists/{wishlist}', [WishlistController::class, 'show']);

    // ➕ Crée une nouvelle wishlist
    Route::post('/wishlists', [WishlistController::class, 'store']);

    // 🔁 Ajoute ou retire un produit dans une wishlist
    Route::post('/wishlists/toggle', [WishlistController::class, 'toggle']);

    // 🧮 Nombre total de produits dans toutes les wishlists
    Route::get('/wishlists-count', [WishlistController::class, 'count']);

    // 🛒 Déplace un produit vers le panier
    Route::post('/wishlists/{wishlist}/move-to-cart/{product}', [WishlistController::class, 'moveToCart']);

    // ❌ Supprime une wishlist entière
    Route::delete('/wishlists/{wishlist}', [WishlistController::class, 'destroy']);
});


Route::post('/stripe/payment-intent', [StripePaymentController::class, 'createPaymentIntent']);
Route::post('/stripe/confirm-payment', [StripePaymentController::class, 'confirmAndProcess']);
Route::post('/stripe/confirm-payment', [StripePaymentController::class, 'confirmAndProcess']);

Route::middleware('auth:sanctum')->post('/payment/cart', [StripeCartPaymentController::class, 'pay']);
Route::middleware('auth:sanctum')->post('/payment/confirm', [StripeCartPaymentController::class, 'confirm']);
Route::middleware('auth:sanctum')->get('/payment/{id}/status', [StripeCartPaymentController::class, 'status']);

Route::post('/carts/set-shipping-address', [CartController::class, 'setShippingAddress']);
Route::post('/carts/set-billing-address', [CartController::class, 'setBillingAddress']);

Route::get('/test-route', fn() => response()->json(['ok' => true]));

Route::middleware('auth:sanctum')->get('/chat/history', [ChatController::class, 'history']);
Route::middleware('auth:sanctum')->post('/chat/respond', [ChatController::class, 'respond']);

