const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Detect language from lyrics
function detectLanguage(lyrics: string): 'Ukrainian' | 'Russian' | 'English' {
  const ukrainianMarkers = ['і', 'ї', 'є', 'ґ', 'тобі', 'мій', 'твій', 'щастя', 'доля', 'хай'];
  const russianMarkers = ['ы', 'ъ', 'тебе', 'мой', 'твой', 'что', 'это', 'счастье', 'судьба'];
  
  let ukrainianScore = 0;
  let russianScore = 0;
  
  const lowerLyrics = lyrics.toLowerCase();
  
  ukrainianMarkers.forEach(marker => {
    if (lowerLyrics.includes(marker)) ukrainianScore++;
  });
  
  russianMarkers.forEach(marker => {
    if (lowerLyrics.includes(marker)) russianScore++;
  });
  
  if (ukrainianScore > russianScore) return 'Ukrainian';
  if (russianScore > ukrainianScore) return 'Russian';
  return 'English';
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { caption, lyrics, postcardType } = await req.json();
    const isPhysical = postcardType === 'physical';
    console.log('Generate personal message function called', { postcardType: postcardType || 'qr' });
    console.log('Input received:', { caption, lyrics: lyrics?.substring(0, 100) + '...' });

    if (!caption) {
      throw new Error('Caption is required');
    }

    const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');
    if (!OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not configured');
    }

    // Detect language from caption and lyrics
    const detectedLanguage = detectLanguage(lyrics || caption);
    console.log('Detected language:', detectedLanguage);

    const languageInstructions = {
      Ukrainian: 'КРИТИЧНО: Створи повідомлення ВИКЛЮЧНО українською мовою. Використовуй природну, живу українську лексику, граматику та правопис.',
      Russian: 'КРИТИЧНО: Создай сообщение ИСКЛЮЧИТЕЛЬНО на русском языке. Используй естественную, живую русскую лексику, грамматику и правописание.',
      English: 'CRITICAL: Create message EXCLUSIVELY in English language. Use natural, warm English vocabulary, grammar and spelling.'
    };

    const systemPrompt = isPhysical
      ? `Ты — автор тёплых, живых личных поздравлений для бумажной музыкальной открытки.
Открытка раскрывается как книжка: слева печатается это поздравление, а справа по центру уже есть кнопка с подписью «НАТИСНИ, ЩОБ ПОЧУТИ», которая включает персональную песню.

${languageInstructions[detectedLanguage]}

Твоя задача:
На основе заголовка обложки и текста песни написать искреннее, естественное поздравление (20–32 слова, строго до 210 символов, 2–3 предложения).

Правила стиля:
- Пиши как живой близкий человек, тепло и просто — БЕЗ канцелярита, пафосных штампов («гармония счастья», «ритм судьбы», «благословение») и неестественных оборотов.
- НИКОГДА не упоминай QR-код, сканирование или телефон.
- НИКОГДА не пиши корявых фраз вроде «пісня через кнопку», «у кнопці», «песня через кнопку».
- Связь с песней делай органичной: либо мягко и естественно упомяни кнопку рядом («Натисни кнопку поруч — там звучить пісня саме для тебе» / «Нажми кнопку рядом и послушай свою песню»), либо просто скажи о самой песне («Ця пісня створена саме для тебе — слухай серцем»).
- Используй 1–2 тёплые детали из текста песни или повода (имя, подарок, праздник, воспоминание), но не цитируй песню дословно.
- Длина: 20–32 слова, максимум 210 символов.

Формат ответа:
Только готовый текст поздравления на языке ${detectedLanguage}, без кавычек и пояснений.`
      : `Ты - эксперт по созданию персональных посланий для обратной стороны открыток. Твоя задача - на основе заголовка лицевой части и слов песни создать теплое, личное послание (25-35 слов, до 210 символів), которое объясняет подарок-песню и передает глубокие чувства отправителя.

${languageInstructions[detectedLanguage]}

Алгоритм работы:

1. Анализ входных данных:
   - Заголовок лицевой части - ключевая эмоция и повод
   - Текст песни - образы, метафоры, настроение для вдохновения
   - Контекст отношений - определить близость отношений (семья, друзья, коллеги)

2. Структура послания:
   Формула: [Личное обращение] + [Метафора/образ из песни] + [Объяснение QR-кода] + [Пожелание/благословение]
   
   Обязательные элементы:
   - Персональное обращение по имени
   - Упоминание QR-кода и песни внутри
   - Связь между песней и получателем
   - Теплые пожелания или благословения

3. Стилистические особенности:
   🎵 Музыкальные метафоры: "мелодия души", "твоя песня", "звучит в сердце", "каждая нота", "гармония жизни", "ритм счастья"
   🌟 Персональные образы: связать качества человека с элементами песни, использовать профессию, хобби, особенности характера
   💝 Эмоциональные акценты: искренность и теплота, признание уникальности получателя, надежда на будущее

4. Технические требования:
   - Длина: 25-35 слов, до 210 символів (2-3 предложения)
   - Тон: Теплый, личный, искренний
   - Язык: ${detectedLanguage} (определен из текста песни)
   - Обязательно: Упоминание QR-кода и песни

5. Избегать:
   - Формальных фраз без эмоций
   - Слишком сложных метафор
   - Банальных поздравлений
   - Прямого цитирования текста песни
   - Превышения лимита слов
   - Превышения 210 символов

Формат ответа:
На выходе только готовый текст послания (25-35 слов, до 210 символів) на языке ${detectedLanguage} без дополнительных пояснений.`;

    const userPrompt = isPhysical
      ? `Заголовок обложки: ${caption}

Текст песни:
${lyrics || 'Не указан'}

Напиши тёплое, живое поздравление для левой страницы разворота музыкальной открытки (без QR-кодов).`
      : `Заголовок лицевой части: ${caption}

Текст песни:
${lyrics || 'Не указан'}

Создай персональное послание для обратной стороны открытки.`;

    const primaryModel = Deno.env.get('OPENAI_MESSAGE_MODEL') || 'gpt-4.1';
    const fallbackModel = primaryModel === 'gpt-4o' ? 'gpt-4o-mini' : 'gpt-4o';

    const callOpenAI = async (model: string) => {
      const isReasoningModel = /^(gpt-5|o1|o3|o4)/.test(model);
      const body: Record<string, unknown> = {
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
      };

      if (isReasoningModel) {
        body.max_completion_tokens = 1000;
      } else {
        body.max_tokens = 500;
        body.temperature = 0.8;
      }

      console.log(`Calling OpenAI (${model})...`);

      return fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify(body),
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
      const errorText = await response.text();
      console.error(`OpenAI API error (${usedModel}):`, response.status, errorText);
      throw new Error(`OpenAI API error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    let personalMessage = data.choices?.[0]?.message?.content?.trim();

    if (!personalMessage) {
      throw new Error('No message generated by AI');
    }

    // Обрезать если AI превысил лимит 210 символов
    if (personalMessage.length > 210) {
      const trimmed = personalMessage.substring(0, 210);
      const lastSentence = Math.max(
        trimmed.lastIndexOf('.'),
        trimmed.lastIndexOf('!'),
        trimmed.lastIndexOf('?')
      );
      personalMessage = lastSentence > 150 
        ? trimmed.substring(0, lastSentence + 1) 
        : trimmed.substring(0, 207) + '...';
    }

    console.log('Personal message generated successfully');
    console.log('Message length:', personalMessage.length);

    return new Response(
      JSON.stringify({ personalMessage }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in generate-personal-message function:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error occurred' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
