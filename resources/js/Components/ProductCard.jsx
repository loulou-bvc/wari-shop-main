import { useState } from 'react';
import useCart from '@/hooks/useCart';
import { addToCart } from '@/api/cartApi';
import CartSelectorModal from '@/Components/CartSelectorModal';
import { toast } from 'react-hot-toast';

export default function ProductCard({ product }) {
    const { carts, selectedCartId, createCart, selectCart } = useCart();
    const [showSelector, setShowSelector] = useState(false);

    const handleAddToCart = async () => {
        try {
            let cartId = selectedCartId;

            if (!carts.length) {
                const cart = await createCart('Mon panier');
                cartId = cart.id;
            } else if (carts.length === 1) {
                cartId = carts[0].id;
                selectCart(cartId);
            } else if (!selectedCartId) {
                setShowSelector(true);
                return;
            }

            await addToCart(cartId, product.id);
            toast.success('Produit ajouté au panier');
        } catch (e) {
            toast.error('Erreur lors de l’ajout');
        }
    };

    return (
        <>
            <div className="p-4 border rounded shadow">
                <img src={product.image_url} alt={product.name} className="w-full h-48 object-cover" />
                <h3 className="mt-2 font-bold">{product.name}</h3>
                <p>{product.price.toFixed(2)} €</p>
                <button onClick={handleAddToCart} className="mt-2 bg-blue-600 text-white px-4 py-2 rounded">
                    Ajouter au panier
                </button>
            </div>

            {showSelector && (
                <CartSelectorModal
                    onClose={() => setShowSelector(false)}
                    onSelect={(id) => {
                        selectCart(id);
                        addToCart(id, product.id).then(() => toast.success('Produit ajouté'));
                        setShowSelector(false);
                    }}
                />
            )}
        </>
    );
}
