import { useState, useContext } from 'react';
import axios from '@/lib/axios';
import { Heart } from 'lucide-react';
import { toast } from 'react-hot-toast';

import { AuthContext } from '@/Contexts/AuthContext';
import { useWishlist } from '@/Contexts/WishlistContext';
import WishlistSelectorModal from '@/Components/WishlistSelectorModal';

export default function WishlistButton({ productId, isInWishlist = false }) {
    const { user } = useContext(AuthContext);
    const { wishlists, fetchWishlists } = useWishlist();

    const [inWishlist, setInWishlist] = useState(isInWishlist);
    const [showSelector, setShowSelector] = useState(false);

    const toggleWishlist = async (wishlistId) => {
        try {
            const res = await axios.post('/api/wishlists/toggle', {
                product_id: productId,
                wishlist_id: wishlistId,
            });

            setInWishlist(res.data.added);
            toast.success(res.data.added ? 'Ajouté à la wishlist' : 'Retiré');
            setShowSelector(false);
            fetchWishlists(); // mettre à jour le contexte si besoin
        } catch {
            toast.error("Erreur lors de la mise à jour de la wishlist");
        }
    };

    const handleClick = () => {
        if (!user) {
            window.location.href = `/login?redirect=/products/${productId}`;
            return;
        }

        if (!wishlists || wishlists.length === 0) {
            toast.error("Aucune wishlist disponible.");
        } else if (wishlists.length === 1) {
            toggleWishlist(wishlists[0].id);
        } else {
            setShowSelector(true);
        }
    };

    return (
        <>
            <button onClick={handleClick} title="Ajouter à la wishlist">
                <Heart
                    className="w-9 h-9 hover:scale-110 transition duration-200"
                    fill={inWishlist ? '#f3597d' : 'none'}
                    stroke={inWishlist ? '#f3597d' : 'black'}
                />
            </button>

            {showSelector && (
                <WishlistSelectorModal
                    productId={productId}
                    wishlists={wishlists}
                    onClose={() => setShowSelector(false)}
                    onSelect={toggleWishlist}
                />
            )}
        </>
    );
}
