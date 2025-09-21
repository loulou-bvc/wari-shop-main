<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\PromoCode;
use App\Services\ExternalProductService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;

class CartController extends Controller
{
    protected ExternalProductService $external;

    public function __construct(ExternalProductService $external)
    {
        $this->external = $external;
    }

    public function index($cartId)
    {
        $cart = Cart::with('items', 'promoCode')->findOrFail($cartId);

        // Récupère tous les product_id
        $productIds = $cart->items->pluck('product_id')->filter()->all();

        // Appel API externe avec ids
        $products = collect($this->external->all(['ids' => $productIds]));

        return response()->json([
            'cart' => [
                'id' => $cart->id,
                'name' => $cart->name,
                'user_id' => $cart->user_id,
                'promo_code_id' => $cart->promo_code_id,
                'discount' => $cart->discount,
                'created_at' => $cart->created_at,
                'updated_at' => $cart->updated_at,
                'promo_code' => $cart->promoCode,
                'items' => $cart->items->map(function ($item) use ($products) {
                    return [
                        'id' => $item->id,
                        'cart_id' => $item->cart_id,
                        'product_id' => $item->product_id,
                        'quantity' => $item->quantity,
                        'created_at' => $item->created_at,
                        'updated_at' => $item->updated_at,
                        'product' => $products->firstWhere('id', (int) $item->product_id),
                    ];
                }),
            ]
        ]);
    }



    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255'
        ]);

        $cart = Cart::create([
            'name' => $request->name,
            'user_id' => Auth::id(), // ✅ suffisant si l'utilisateur est toujours authentifié via token
        ]);

        return response()->json(['message' => 'Panier créé', 'cart' => $cart]);
    }

    public function show($cartId)
    {
        $cart = Cart::with('items', 'promoCode')->findOrFail($cartId);

        foreach ($cart->items as $item) {
            $item->product = $this->external->show($item->product_id); // appel API externe
        }

        return response()->json([
            'cart' => [
                ...$cart->toArray(),
                'items' => $cart->items, // produit injecté ici
            ]
        ]);
    }

    public function add($cartId, $productId)
    {
        $product = $this->external->show($productId);
        if (!$product || isset($product['message'])) {
            return response()->json(['error' => 'Produit introuvable'], 404);
        }

        $cart = Cart::findOrFail($cartId);
        $item = $cart->items()->where('product_id', $productId)->first();

        if ($item) {
            $item->increment('quantity');
        } else {
            $cart->items()->create([
                'product_id' => $productId,
                'quantity' => 1,
            ]);
        }

        return response()->json(['message' => 'Produit ajouté']);
    }

    public function update(Request $request, $cartId, $productId)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1'
        ]);

        $cart = Cart::findOrFail($cartId);
        $item = $cart->items()->where('product_id', $productId)->first();

        if ($item) {
            $item->update(['quantity' => $request->input('quantity')]);
        }

        return response()->json(['message' => 'Quantité mise à jour']);
    }

    public function remove($cartId, $productId)
    {
        $cart = Cart::findOrFail($cartId);
        $cart->items()->where('product_id', $productId)->delete();

        return response()->json(['message' => 'Produit retiré du panier']);
    }

    public function clear($cartId)
    {
        $cart = Cart::findOrFail($cartId);
        $cart->items()->delete();

        return response()->json(['message' => 'Panier vidé']);
    }

    public function applyPromo(Request $request, $cartId)
    {
        $validated = $request->validate([
            'code' => 'required|string|exists:promo_codes,code'
        ]);

        $promoCode = PromoCode::where('code', $validated['code'])
            ->where(function ($query) {
                $query->whereNull('valid_until')->orWhere('valid_until', '>=', now());
            })
            ->where(function ($query) {
                $query->whereNull('usage_limit')->orWhereRaw('usage_limit > used_count');
            })
            ->firstOrFail();

        $cart = Cart::findOrFail($cartId);
        $cart->update(['promo_code_id' => $promoCode->id]);

        return response()->json(['message' => 'Code promo appliqué', 'promo' => $promoCode]);
    }

    public function removePromo($cartId)
    {
        $cart = Cart::findOrFail($cartId);
        $cart->update(['promo_code_id' => null]);

        return response()->json(['message' => 'Code promo retiré']);
    }

    public function merge($fromCartId, $toCartId)
    {
        $fromCart = Cart::with('items')->findOrFail($fromCartId);
        $toCart = Cart::with('items')->findOrFail($toCartId);

        foreach ($fromCart->items as $item) {
            $existing = $toCart->items()->where('product_id', $item->product_id)->first();
            if ($existing) {
                $existing->quantity += $item->quantity;
                $existing->save();
            } else {
                $toCart->items()->create([
                    'product_id' => $item->product_id,
                    'quantity' => $item->quantity,
                ]);
            }
        }

        $fromCart->items()->delete();
        $fromCart->delete();

        return response()->json(['message' => 'Paniers fusionnés']);
    }

    public function all()
    {
        $userId = Auth::id();

        $carts = Cart::with('items')
            ->where('user_id', $userId)
            ->get();

        // Hydrate les produits via l'API externe
        foreach ($carts as $cart) {
            foreach ($cart->items as $item) {
                $item->product = $this->external->show($item->product_id);
            }
        }

        return response()->json(['carts' => $carts]);
    }

    public function setShippingAddress(Request $request)
    {
        $data = $request->validate([
            'cart_id' => 'required|exists:carts,id',
            'address_id' => 'required|exists:addresses,id',
        ]);

        $cart = \App\Models\Cart::findOrFail($data['cart_id']);

        $cart->shipping_address_id = $data['address_id'];
        $cart->save();

        return response()->json(['message' => 'Adresse associée au panier.']);
    }


    public function setBillingAddress(Request $request)
    {
        $data = $request->validate([
            'cart_id' => 'required|exists:carts,id',
            'address_id' => 'required|exists:addresses,id',
        ]);

        $cart = \App\Models\Cart::where('id', $data['cart_id'])
            ->where('user_id', Auth::id())
            ->firstOrFail();

        $address = \App\Models\Address::where('id', $data['address_id'])
            ->where('user_id', Auth::id())
            ->firstOrFail();

        $cart->billing_address_id = $address->id;
        $cart->save();

        return response()->json([
            'message' => 'Adresse de facturation associée au panier.',
            'cart' => $cart->load('billingAddress'),
        ]);
    }

}
