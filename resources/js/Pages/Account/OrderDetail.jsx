import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import api from '@/lib/axios';
import AppLayout from '@/Layouts/AppLayout';

export default function OrderDetail() {
    const { props } = usePage();
    const { id } = props;

    const [order, setOrder] = useState(null);
    const [invoice, setInvoice] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadingInvoice, setLoadingInvoice] = useState(false);

    useEffect(() => {
        api.get(`/api/orders/${id}`).then((res) => {
            setOrder(res.data.order);
            setLoading(false);
        });

        fetchInvoice();
    }, [id]);

    const fetchInvoice = async () => {
        setLoadingInvoice(true);
        try {
            const res = await api.get(`/api/invoices/${id}/json`);
            setInvoice(res.data);
        } catch {
            setInvoice(null);
        } finally {
            setLoadingInvoice(false);
        }
    };

    const generateInvoice = async () => {
        if (!confirm("Générer la facture pour cette commande ?")) return;
        try {
            await api.post(`/api/invoices/${id}/regenerate`);
            await fetchInvoice();
            alert("✅ Facture générée avec succès !");
        } catch {
            alert("❌ Erreur lors de la génération de la facture.");
        }
    };

    if (loading || !order) {
        return (
            <AppLayout>
                <div className="text-center py-10 text-gray-500">Chargement de la commande...</div>
            </AppLayout>
        );
    }

    const clientName = order.user?.name || order.billing_name || '—';
    const clientEmail = order.user?.email || order.billing_email || '—';

    return (
        <AppLayout>
            <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">
                <h1 className="text-3xl font-bold">📄 Détail de la commande #{order.id}</h1>

                {/* Infos principales */}
                <div className="bg-white rounded shadow p-6 space-y-2">
                    <p><strong>Référence :</strong> {order.reference}</p>
                    <p><strong>Client :</strong> {clientName} ({clientEmail})</p>
                    <p><strong>Date :</strong> {new Date(order.created_at).toLocaleDateString()}</p>
                    <p><strong>Statut :</strong> <span className="capitalize">{order.status}</span></p>
                    <p><strong>Total :</strong> {Number(order.total_price).toFixed(2)} €</p>
                </div>

                {/* Livraison */}
                {order.delivery && (
                    <div className="bg-white rounded shadow p-6 space-y-2">
                        <h2 className="text-xl font-semibold mb-2">🚚 Livraison</h2>
                        <p><strong>Transporteur :</strong> {order.delivery.delivered_by}</p>
                        <p><strong>Numéro de suivi :</strong> {order.delivery.tracking_number}</p>
                        <p><strong>Statut :</strong> <span className="capitalize">{order.delivery.status}</span></p>
                        <p><strong>Date prévue :</strong> {order.delivery.delivery_date
                            ? new Date(order.delivery.delivery_date).toLocaleDateString()
                            : 'Non précisée'}
                        </p>
                    </div>
                )}

                {/* Produits commandés */}
                <div className="bg-white rounded shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">🛒 Produits commandés</h2>
                    <table className="w-full text-sm table-auto border">
                        <thead className="bg-gray-100 text-left">
                        <tr>
                            <th className="p-2">Image</th>
                            <th className="p-2">Produit</th>
                            <th className="p-2">Quantité</th>
                            <th className="p-2">Prix unitaire</th>
                            <th className="p-2">Total</th>
                        </tr>
                        </thead>
                        <tbody>
                        {order.items?.map((item) => (
                            <tr key={item.id} className="border-t">
                                <td className="p-2">
                                    {item.product?.image_url ? (
                                        <img
                                            src={item.product.image_url}
                                            alt={item.product.name}
                                            className="w-16 h-16 object-cover rounded"
                                        />
                                    ) : (
                                        <div className="w-16 h-16 bg-gray-100 flex items-center justify-center text-xs text-gray-400 rounded">
                                            N/A
                                        </div>
                                    )}
                                </td>
                                <td className="p-2">{item.product?.name || `Produit #${item.product_id}`}</td>
                                <td className="p-2">{item.quantity}</td>
                                <td className="p-2">{Number(item.unit_price).toFixed(2)} €</td>
                                <td className="p-2">{Number(item.total_price).toFixed(2)} €</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                {/* Facture */}
                <div className="bg-white rounded shadow p-6">
                    <h2 className="text-xl font-semibold mb-4">🧾 Facture</h2>

                    {loadingInvoice ? (
                        <p className="text-gray-500">Chargement de la facture...</p>
                    ) : invoice ? (
                        <>
                            <p><strong>Référence :</strong> {invoice.reference}</p>
                            <p><strong>Total TTC :</strong> {invoice.total_price} €</p>

                            <div className="flex gap-4 mt-4">
                                <a
                                    href={`/api/invoices/${id}/view`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 underline"
                                >
                                    Voir en ligne
                                </a>
                                <a
                                    href={`/api/invoices/${id}/download`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-green-600 underline"
                                >
                                    Télécharger PDF
                                </a>
                            </div>
                        </>
                    ) : (
                        <div className="space-y-2">
                            <p className="text-gray-600">Aucune facture générée pour cette commande.</p>
                            <button
                                onClick={generateInvoice}
                                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                            >
                                Générer la facture
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
