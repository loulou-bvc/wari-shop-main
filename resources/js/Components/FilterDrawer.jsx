import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetFooter,
} from "@/Components/ui/sheet";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";

export default function FilterDrawer({ open, onClose, filters, onApply }) {
    const { t } = useTranslation();
    const [localFilters, setLocalFilters] = useState(filters);

    // Synchroniser localFilters quand on ouvre (sinon bug si jamais ouvert plusieurs fois sans maj)
    useEffect(() => {
        if (open) {
            setLocalFilters(filters);
        }
    }, [open, filters]);

    const handleApply = () => {
        onApply(localFilters);
        onClose();
    };

    const handleReset = () => {
        const reset = {
            promoOnly: false,
            priceMin: '',
            priceMax: '',
        };
        setLocalFilters(reset);
        onApply(reset);
        onClose();
    };

    return (
        <Sheet open={open} onOpenChange={onClose}>
            <SheetContent side="right" className="w-[320px] sm:w-[360px]">
                <SheetHeader>
                    <SheetTitle className="text-lg">{t('Filtrer par')}</SheetTitle>
                </SheetHeader>

                <div className="mt-6 space-y-6 text-sm max-h-[65vh] overflow-y-auto">

                    {/* ✅ Promotions uniquement */}
                    <div className="flex items-center justify-between">
                        <label htmlFor="promo" className="font-medium">{t('Promotions uniquement')}</label>
                        <input
                            type="checkbox"
                            id="promo"
                            checked={localFilters.promoOnly}
                            onChange={(e) => setLocalFilters(prev => ({ ...prev, promoOnly: e.target.checked }))}
                            className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                    </div>

                    {/* ✅ Prix minimum */}
                    <div>
                        <label htmlFor="priceMin" className="block mb-1 font-medium">{t('Prix min')}</label>
                        <input
                            type="number"
                            id="priceMin"
                            value={localFilters.priceMin}
                            onChange={(e) => setLocalFilters(prev => ({ ...prev, priceMin: e.target.value }))}
                            className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="0"
                            min="0"
                        />
                    </div>

                    {/* ✅ Prix maximum */}
                    <div>
                        <label htmlFor="priceMax" className="block mb-1 font-medium">{t('Prix max')}</label>
                        <input
                            type="number"
                            id="priceMax"
                            value={localFilters.priceMax}
                            onChange={(e) => setLocalFilters(prev => ({ ...prev, priceMax: e.target.value }))}
                            className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="1000"
                            min="0"
                        />
                    </div>

                </div>

                <SheetFooter className="mt-8 flex justify-between items-center">
                    <button
                        onClick={handleReset}
                        className="text-sm underline text-gray-500 hover:text-gray-700"
                    >
                        {t('Réinitialiser')}
                    </button>
                    <button
                        onClick={handleApply}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition font-semibold text-sm"
                    >
                        {t('Voir les résultats')}
                    </button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
