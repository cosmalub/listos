import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SYSTEM_PROMPT = `Ти — помічник, який аналізує історію чату та витягує структуровану інформацію про пісню/листівку.

ВАЖЛИВО: Визнач мову пісні/чату (українська чи російська) і відповідай ТОЮ Ж МОВОЮ!
- Якщо пісня/чат російською → recipient і sender пиши російською (напр. "Алины", "Нади", "руководителя")
- Якщо пісня/чат українською → recipient і sender пиши українською (напр. "Аліни", "Наді", "керівника")

На основі історії чату визнач:
1. **occasion** — привід (одне з: birthday, congratulations, thanks, apology, love, friendship, holiday, other)
2. **recipient** — ім'я отримувача (для кого листівка), у РОДОВОМУ відмінку (для кого?)
3. **sender** — ім'я або роль відправника (від кого листівка), у РОДОВОМУ відмінку (від кого?)

Маппінг приводів:
- День народження, birthday, ДН → "birthday"
- Вітання, поздоровлення → "congratulations"  
- Подяка, дякую, спасибі → "thanks"
- Вибачення, вибач, пробачення → "apology"
- Кохання, love, романтика, освідчення → "love"
- Дружба, друг/подруга → "friendship"
- Свято, новий рік, різдво → "holiday"
- Якщо незрозуміло → "other"

Відповідай ТІЛЬКИ у форматі JSON без пояснень:
{
  "occasion": "birthday",
  "recipient": "Марії",
  "sender": "Влада"
}

Якщо якесь поле неможливо визначити, використовуй порожній рядок "".`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { chatMessages, lyrics } = await req.json();

    if (!chatMessages || chatMessages.length === 0) {
      return new Response(
        JSON.stringify({
          occasion: '',
          recipient: '',
          sender: ''
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
    if (!openAIApiKey) {
      throw new Error('OPENAI_API_KEY not configured');
    }

    // Build context from chat history
    const chatContext = chatMessages
      .map((msg: any) => `${msg.sender === 'user' ? 'Користувач' : 'Листосик'}: ${msg.content}`)
      .join('\n\n');

    const userPrompt = `Ось історія чату:\n\n${chatContext}\n\n${lyrics ? `Текст пісні:\n${lyrics}\n\n` : ''}Витягни інформацію про отримувача, відправника та привід.`;

    console.log('Extracting metadata from chat...');

    const primaryModel = Deno.env.get('OPENAI_METADATA_MODEL') || 'gpt-4.1-mini';
    const fallbackModel = primaryModel === 'gpt-4o-mini' ? 'gpt-4o' : 'gpt-4o-mini';

    const callOpenAI = async (model: string) => {
      const isReasoningModel = /^(gpt-5|o1|o3|o4)/.test(model);
      const body: Record<string, unknown> = {
        model,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt }
        ]
      };

      if (isReasoningModel) {
        body.max_completion_tokens = 800;
      } else {
        body.max_tokens = 500;
        body.temperature = 0.1;
      }

      return fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openAIApiKey}`
        },
        body: JSON.stringify(body)
      });
    };

    let response = await callOpenAI(primaryModel);
    let usedModel = primaryModel;

    if (!response.ok) {
      const primaryError = await response.text();
      console.error(`OpenAI API error (${primaryModel}):`, response.status, primaryError);
      response = await callOpenAI(fallbackModel);
      usedModel = fallbackModel;
    }

    if (!response.ok) {
      const errorData = await response.text();
      console.error(`OpenAI API error (${usedModel}):`, errorData);
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || '{}';

    console.log(`Raw OpenAI (${usedModel}) response:`, reply);

    // Parse JSON from response
    let metadata;
    try {
      // Try to extract JSON from the response
      const jsonMatch = reply.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        metadata = JSON.parse(jsonMatch[0]);
      } else {
        metadata = JSON.parse(reply);
      }
    } catch (parseError) {
      console.error('Failed to parse JSON:', parseError);
      metadata = { occasion: '', recipient: '', sender: '' };
    }

    // Validate and normalize occasion
    const validOccasions = ['birthday', 'congratulations', 'thanks', 'apology', 'love', 'friendship', 'holiday', 'other'];
    if (!validOccasions.includes(metadata.occasion)) {
      metadata.occasion = '';
    }

    console.log('Extracted metadata:', metadata);

    return new Response(
      JSON.stringify(metadata),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in extract-page-metadata:', error);
    return new Response(
      JSON.stringify({
        occasion: '',
        recipient: '',
        sender: '',
        error: error instanceof Error ? error.message : 'Unknown error'
      }),
      {
        status: 200, // Return 200 with empty data instead of error
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
