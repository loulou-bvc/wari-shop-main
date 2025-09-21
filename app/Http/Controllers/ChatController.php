<?php

namespace App\Http\Controllers;

use App\Services\ChatIntentService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use App\Models\ChatMessage;

class ChatController extends Controller
{
    public function respond(Request $request)
    {
        $request->validate([
            'prompt' => 'required|string',
            'history' => 'array',
            'memory' => 'array',
        ]);

        try {
            $prompt = $request->input('prompt');
            $history = $request->input('history', []);
            $memory = $request->input('memory', []);

            // 🧠 Nouvelle logique : intention détectée
            $intentService = new ChatIntentService();
            $intent = $intentService->detect($prompt);

            if ($intent) {
                $response = $intentService->handleIntent($intent);
            } else {
                // Fallback IA
                $response = $this->askGroq($prompt, $history, $memory);
            }

            // Historisation si connecté
            $userId = auth()->check() ? auth()->id() : null;
            if ($userId) {
                ChatMessage::create(['role' => 'user', 'content' => $prompt, 'user_id' => $userId]);
                ChatMessage::create(['role' => 'assistant', 'content' => $response, 'user_id' => $userId]);
            }

            return response()->json(['response' => $response]);

        } catch (\Throwable $e) {
            \Log::error('[Chat API Error]', ['error' => $e->getMessage()]);
            return response()->json(['response' => 'Erreur interne du chatbot.'], 500);
        }
    }


    protected function askGroq(string $prompt, array $history, array $memory): string
    {
        $messages = [];
        $allowedRoles = ['user', 'assistant', 'system'];

        foreach ($history as $msg) {
            if (
                isset($msg['role'], $msg['content']) &&
                in_array($msg['role'], $allowedRoles)
            ) {
                $messages[] = [
                    'role' => $msg['role'],
                    'content' => $msg['content'],
                ];
            }
        }

        if (!empty($memory)) {
            $memTxt = collect($memory)->map(fn($v, $k) => "$k: $v")->implode(', ');
            $messages[] = [
                'role' => 'system',
                'content' => "Infos utilisateur : $memTxt",
            ];
        }

        $messages[] = [
            'role' => 'user',
            'content' => $prompt,
        ];

        $apiKey = env('GROQ_API_KEY');
        $url = 'https://api.groq.com/openai/v1/chat/completions';

        $response = Http::withToken($apiKey)
            ->timeout(20)
            ->post($url, [
                'model' => 'llama3-70b-8192', // ✅ modèle actuel valide
                'messages' => $messages,
                'temperature' => 0.7,
            ]);


        if (!$response->successful()) {
            \Log::error('Groq API Error', ['body' => $response->body()]);
            return 'Erreur de communication avec le modèle IA.';
        }

        return $response->json('choices.0.message.content') ?? 'Pas de réponse du modèle.';
    }

    public function history(Request $request)
    {
        $userId = auth()->id();

        $messages = ChatMessage::where('user_id', $userId)
            ->orderBy('created_at')
            ->get();

        return response()->json(['history' => $messages]);
    }

}
