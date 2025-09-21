import { askGroq } from '@/lib/groq';

export async function POST(req: Request) {
    try {
        const { prompt, history, memory } = await req.json();

        const aiResponse = await askGroq(prompt, history || [], memory || {});
        return Response.json({ response: aiResponse });
    } catch (err) {
        console.error('[Chat API Error]', err);
        return new Response(JSON.stringify({ response: 'Erreur lors du traitement de votre message.' }), {
            status: 500,
        });
    }
}