<?php

namespace App\Http\Controllers;

use App\Services\ExternalInvoiceService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class InvoiceController extends Controller
{
    public function __construct(protected ExternalInvoiceService $invoices) {}

    public function download($orderId)
    {
        try {
            $pdf = $this->invoices->download($orderId);

            return response($pdf, 200)
                ->header('Content-Type', 'application/pdf')
                ->header('Content-Disposition', 'attachment; filename="facture_'.$orderId.'.pdf"');
        } catch (\Throwable $e) {
            Log::error("❌ Erreur téléchargement facture #$orderId", ['error' => $e->getMessage()]);
            return response()->json(['message' => 'Impossible de télécharger la facture.'], 500);
        }
    }

    public function view($orderId)
    {
        try {
            $pdf = $this->invoices->view($orderId);

            return response($pdf, 200)
                ->header('Content-Type', 'application/pdf');
        } catch (\Throwable $e) {
            Log::error("❌ Erreur affichage facture #$orderId", ['error' => $e->getMessage()]);
            return response()->json(['message' => 'Impossible d’afficher la facture.'], 500);
        }
    }

    public function json($orderId)
    {
        try {
            $data = $this->invoices->json($orderId);

            if (!$data || isset($data['message'])) {
                return response()->json(['message' => 'Facture non trouvée.'], 404);
            }

            return response()->json($data);
        } catch (\Throwable $e) {
            Log::error("❌ Erreur récupération JSON facture #$orderId", ['error' => $e->getMessage()]);
            return response()->json(['message' => 'Erreur de récupération des données.'], 500);
        }
    }

    public function regenerate($orderId)
    {
        try {
            $invoice = $this->invoices->regenerate($orderId);

            return response()->json([
                'message' => 'Facture régénérée avec succès.',
                'path' => $invoice['path'] ?? null,
                'url' => $invoice['url'] ?? null,
            ]);
        } catch (\Throwable $e) {
            Log::error("❌ Erreur régénération facture #$orderId", ['error' => $e->getMessage()]);
            return response()->json(['message' => 'Erreur lors de la régénération.'], 500);
        }
    }
}
