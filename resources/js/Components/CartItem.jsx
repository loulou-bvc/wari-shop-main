import React from 'react';
import { useTranslation } from 'react-i18next';

export default function CartItem({ item, onRemove }) {
    const { t } = useTranslation();
    const { product, quantity } = item;

    // Produit manquant ou vide
    if (!product || typeof product !== 'object' || Object.keys(product).length === 0) {
        return (
            <div className="flex gap-4 border-b py-4 text-sm text-yellow-800 bg-yellow-50 px-4 rounded">
                <div className="flex-grow">
                    ⚠️ {t('Produit introuvable ou supprimé')} (ID : {item.product_id})
                </div>
                <button
                    onClick={() => onRemove(item.product_id)}
                    className="text-red-600 underline"
                >
                    {t('Supprimer')}
                </button>
            </div>
        );
    }

    const hasPromo = product.promo && product.discounted_price;
    const unitPrice = hasPromo
        ? parseFloat(product.discounted_price)
        : parseFloat(product.price_ttc || product.final_price || 0);
    const totalPrice = unitPrice * quantity;

    return (
        <div className="flex gap-4 border-b py-4">
            <img
                src={product.image_url || 'https://via.placeholder.com/100?text=Image'}
                alt={product.name}
                className="w-24 h-24 object-cover rounded"
            />
            <div className="flex flex-col justify-between flex-grow">
                <div>
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                    <p className="text-sm text-gray-600">{t('Quantité')} : {quantity}</p>

                    {hasPromo ? (
                        <>
                            <p className="text-sm text-gray-500 line-through">
                                {t('Prix unitaire')} : {parseFloat(product.price_ttc || product.final_price || 0).toFixed(2)} €
                            </p>
                            <p className="text-sm text-green-600 font-medium">
                                {t('Promo')} : {unitPrice.toFixed(2)} €
                            </p>
                        </>
                    ) : (
                        <p className="text-sm text-gray-600">
                            {t('Prix unitaire')} : {unitPrice.toFixed(2)} €
                        </p>
                    )}
                </div>

                <div className="text-sm font-semibold text-right text-blue-600">
                    {t('Total')} : {totalPrice.toFixed(2)} €
                </div>
            </div>

            <button
                onClick={() => onRemove(item.product_id)}
                className="text-red-500 text-sm hover:underline"
            >
                {t('Supprimer')}
            </button>
        </div>
    );
}
