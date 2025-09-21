import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetFooter,
} from "@/Components/ui/sheet";
import { Link } from "@inertiajs/react";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import useCart from "@/hooks/useCart";
import CartItem from "@/Components/CartItem";

export default function CartDrawer({ open, onClose }) {
    const { t } = useTranslation();
    const { selectedCart, fetchCarts } = useCart();

    const hasItems = selectedCart?.items?.length > 0;

    useEffect(() => {
        if (open) fetchCarts?.();
    }, [open]);

    const total = hasItems
        ? selectedCart.items.reduce((sum, item) => {
            const product = item.product;
            if (!product) return sum;

            const hasPromo =
                product.promo && typeof product.discounted_price === "number";
            const price = hasPromo
                ? product.discounted_price
                : parseFloat(product.price_ttc || product.final_price || 0);

            return sum + price * (item.quantity ?? 1);
        }, 0)
        : 0;

    return (
        <Sheet open={open} onOpenChange={onClose}>
            <SheetContent side="right" className="w-[400px] sm:w-[420px] flex flex-col">
                <SheetHeader>
                    <SheetTitle className="text-lg">
                        🛒 {t("Mon panier")}
                        {selectedCart?.name ? ` : ${selectedCart.name}` : ""}
                    </SheetTitle>
                </SheetHeader>

                <div className="mt-6 space-y-4 text-sm max-h-[55vh] overflow-y-auto flex-1">
                    {hasItems ? (
                        selectedCart.items.map((item) => (
                            <CartItem key={item.product_id} item={item} onRemove={() => {}} />
                        ))
                    ) : (
                        <p className="text-gray-500">{t("Votre panier est vide.")}</p>
                    )}
                </div>

                {hasItems && (
                    <div className="text-right text-base font-semibold mt-4 pr-2">
                        {t("Total")} : {total.toFixed(2)} €
                    </div>
                )}

                <SheetFooter className="mt-6 flex justify-between">
                    <Link href="/products" className="text-sm underline text-gray-500">
                        ← {t("Continuer mes achats")}
                    </Link>

                    <Link
                        href={selectedCart?.id ? `/carts/${selectedCart.id}` : '/carts'}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                        {t('Aller au panier')}
                    </Link>

                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
