<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Services\ExternalProductService;

// 🧑 Auth routes
require __DIR__.'/auth.php';

// 🏠 Accueil
Route::get('/', fn () => Inertia::render('Home'))->name('home');

// 🛍️ Produits
Route::get('/products', function (ExternalProductService $external) {
    return Inertia::render('Products/Index', [
        'products' => $external->all(),
    ]);
})->name('products.index');

Route::get('/products/{id}', function ($id, ExternalProductService $external) {
    $product = $external->show($id);

    if (!$product || isset($product['message'])) {
        abort(404, 'Produit non trouvé via API fournisseur.');
    }

    return Inertia::render('Products/Show', [
        'product' => $product,
        'isInWishlist' => auth()->check()
            ? auth()->user()->wishlist()->where('product_id', $id)->exists()
            : false,
    ]);
})->name('products.show');

// 🔥 Promotions
Route::get('/promos', fn () => Inertia::render('Products/Promos'))->name('products.promos');

// ❤️ Wishlist

// 🛒 Paniers utilisateur (pas de panier actif, pas de localStorage)
Route::get('/carts', fn () => Inertia::render('Cart/CartListPage'))->name('carts.index'); // liste des paniers
Route::get('/carts/{id}', function ($id) {
    return Inertia::render('Cart/Show', ['cartId' => (int) $id]);
})->where('id', '[0-9]+')->name('carts.show');


// 🚚 Livraison & paiement
Route::get('/checkout/shipping', fn () => Inertia::render('Checkout/ShippingPage'))
    ->name('checkout.shipping');

Route::get('/checkout/payment', function (Request $request) {
    return Inertia::render('Checkout/PaymentPage', [
        'cartId' => $request->query('cart'), // ✅ ici ça fonctionne
    ]);
})->name('checkout.payment');


// 👤 Profil utilisateur
Route::get('/profile', fn () => Inertia::render('Profile/Edit'))->name('profile.edit');

Route::get('/orders/{id}', fn ($id) => Inertia::render('Account/OrderDetail', ['id' => (int) $id]))
    ->name('account.orders.show');

// 📦 Adresses
Route::get('/account/addresses', fn () => Inertia::render('Account/AddressesPage'))
    ->name('account.addresses');

// 🧩 Catégories & univers
Route::get('/categories', fn () => Inertia::render('CategoryGrid'))->name('categories');
Route::get('/categories/{slug}', fn ($slug) => Inertia::render('Category/Show', ['slug' => $slug]))
    ->name('categories.show');

Route::get('/univers', fn () => Inertia::render('Discovery'))->name('discovery');

// ✅ Optionnel : tableau de bord
Route::get('/dashboard', fn () => Inertia::render('Dashboard'))
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

// 🧾 Liste des wishlists
Route::get('/wishlists', fn () => Inertia::render('Wishlist/List'))
    ->name('wishlists.index');

Route::get('/wishlists/{id}', fn ($id) => Inertia::render('Wishlist/Show', [
    'wishlistId' => (int) $id
]))->name('wishlists.show');



Route::get('/wishlist', fn () => Inertia::render('Wishlist/Index'))->name('wishlist');

Route::get('/confirmation/{payment}', function ($paymentId) {
    return Inertia::render('Checkout/ConfirmationPage', [
        'paymentId' => (int) $paymentId,
    ]);
})->name('confirmation');

Route::get('/orders', fn () => Inertia::render('Account/Orders'))
    ->name('account.orders');

// 🔄 Retours & remboursements
Route::get('/returns', fn () => Inertia::render('Account/Returns'))
    ->name('account.returns');

// ❓ Besoin d'aide
Route::get('/help', fn () => Inertia::render('Account/Help'))
    ->name('account.help');

