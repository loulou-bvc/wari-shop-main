<?php

namespace App\Http\Controllers;

use App\Models\Wishlist;
use App\Models\WishlistItem;
use App\Models\Cart;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Services\ExternalProductService;


class WishlistController extends Controller
{
    protected ExternalProductService $external;

    public function __construct(ExternalProductService $external)
    {
        $this->external = $external;
    }

    public function index()
    {
        $wishlists = Wishlist::with('items')->where('user_id', Auth::id())->get();

        // Collecter tous les product_id
        $productIds = $wishlists->flatMap->items->pluck('product_id')->unique()->toArray();

        // Appel à l’API externe
        $products = collect($this->external->all(['ids' => $productIds]));

        // Associer les produits à chaque item
        foreach ($wishlists as $wishlist) {
            foreach ($wishlist->items as $item) {
                $item->product = $products->firstWhere('id', (int) $item->product_id);
            }
        }

        return response()->json(['wishlists' => $wishlists]);
    }

    public function show($wishlistId)
    {
        $wishlist = Wishlist::with('items')->where('user_id', Auth::id())->findOrFail($wishlistId);

        $productIds = $wishlist->items->pluck('product_id')->unique()->toArray();
        $products = collect($this->external->all(['ids' => $productIds]));

        foreach ($wishlist->items as $item) {
            $item->product = $products->firstWhere('id', (int) $item->product_id);
        }

        return response()->json(['wishlist' => $wishlist]);
    }

    public function store(Request $request)
    {
        $request->validate(['name' => 'required|string|max:255']);

        $wishlist = Wishlist::create([
            'user_id' => $request->user()->id,
            'name' => $request->name,
        ]);

        return response()->json(['wishlist' => $wishlist], 201);
    }

    public function toggle(Request $request)
    {
        $request->validate([
            'wishlist_id' => 'required|integer',
            'product_id' => 'required|integer',
        ]);

        $wishlist = Wishlist::where('user_id', $request->user()->id)
            ->findOrFail($request->wishlist_id);

        $existing = $wishlist->items()->where('product_id', $request->product_id)->first();

        if ($existing) {
            $existing->delete();
            return response()->json(['added' => false]);
        }

        $wishlist->items()->create(['product_id' => $request->product_id]);
        return response()->json(['added' => true]);
    }

    public function count(Request $request)
    {
        $count = WishlistItem::whereHas('wishlist', fn($q) => $q->where('user_id', $request->user()->id))->count();
        return response()->json(['count' => $count]);
    }

    public function moveToCart(Request $request, $wishlistId, $productId)
    {
        $request->validate([
            'cart_id' => 'required|integer|exists:carts,id',
        ]);

        $user = $request->user();

        // Vérifie que la wishlist appartient bien à l'utilisateur
        $wishlist = Wishlist::where('id', $wishlistId)
            ->where('user_id', $user->id)
            ->firstOrFail();

        // Vérifie que le panier appartient bien à l'utilisateur
        $cart = Cart::where('id', $request->cart_id)
            ->where('user_id', $user->id)
            ->firstOrFail();

        // Supprimer l'item de la wishlist
        WishlistItem::where('wishlist_id', $wishlist->id)
            ->where('product_id', $productId)
            ->delete();

        // Ajouter ou incrémenter dans le panier ciblé
        $item = $cart->items()->where('product_id', $productId)->first();

        if ($item) {
            $item->increment('quantity');
        } else {
            $cart->items()->create([
                'product_id' => $productId,
                'quantity' => 1,
            ]);
        }

        return response()->json(['message' => 'Produit déplacé dans le panier sélectionné']);
    }


    public function destroy($wishlistId)
    {
        Wishlist::where('id', $wishlistId)
            ->where('user_id', Auth::id())
            ->delete();

        return response()->json(['message' => 'Wishlist supprimée']);
    }

}
