const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

type SunoModel = 'V6' | 'V6_MINI' | 'V6_WILD';

interface MusicGenerationRequest {
  lyrics: string;
  style?: string;
  title?: string;
  userFeedback?: string;
  model?: SunoModel | string;
  duration?: number; // Target length in seconds (10-360, e.g. 120 for physical sound cards)
  vocalGender?: 'm' | 'f' | 'male' | 'female';
  styleWeight?: number;
  weirdnessConstraint?: number;
  audioWeight?: number;
  negativeTags?: string | string[];
}

interface MusicVariant {
  id: string;
  title: string;
  description: string;
  audioUrl: string;
  duration: number;
  style: string;
}

function normalizeSunoModel(model?: string): SunoModel {
  if (model === 'V6_MINI' || model === 'V6_WILD' || model === 'V6') {
    return model;
  }
  return 'V6';
}

function normalizeVocalGender(gender?: string): 'm' | 'f' | undefined {
  if (!gender) return undefined;
  const g = gender.toLowerCase().trim();
  if (g === 'm' || g === 'male') return 'm';
  if (g === 'f' || g === 'female') return 'f';
  return undefined;
}

function extractTracksFromRecordInfo(taskData: any, fallbackTitle: string, fallbackStyle: string): MusicVariant[] {
  let parsed: any = null;
  if (taskData?.resultJson) {
    if (typeof taskData.resultJson === 'string') {
      try {
        parsed = JSON.parse(taskData.resultJson);
      } catch (e) {
        console.warn('Failed to parse resultJson:', e);
      }
    } else if (typeof taskData.resultJson === 'object') {
      parsed = taskData.resultJson;
    }
  }

  const candidateArrays = [
    parsed?.resultObject?.data,
    parsed?.resultObject?.sunoData,
    Array.isArray(parsed?.resultObject) ? parsed.resultObject : null,
    parsed?.sunoData,
    parsed?.data,
    Array.isArray(parsed) ? parsed : null,
    taskData?.response?.sunoData,
    taskData?.response?.data,
  ];

  for (const arr of candidateArrays) {
    if (Array.isArray(arr) && arr.length > 0 && typeof arr[0] === 'object') {
      const variants: MusicVariant[] = arr
        .map((track: any, index: number) => ({
          id: track.id || `variant-${index + 1}`,
          title: track.title || `${fallbackTitle} (${index + 1})`,
          description: `Style: ${track.tags || track.style || fallbackStyle}`,
          audioUrl: track.audio_url || track.audioUrl || track.stream_audio_url || track.streamAudioUrl || '',
          duration: Number(track.duration) || 0,
          style: track.tags || track.style || fallbackStyle,
        }))
        .filter((v: MusicVariant) => !!v.audioUrl);

      if (variants.length > 0) return variants;
    }
  }

  // Fallback: resultUrls string array
  const resultUrls = parsed?.resultUrls;
  if (Array.isArray(resultUrls) && resultUrls.length > 0) {
    return resultUrls
      .filter((u: any) => typeof u === 'string' && u.length > 0)
      .map((url: string, index: number) => ({
        id: `variant-${index + 1}`,
        title: `${fallbackTitle} (${index + 1})`,
        description: `Style: ${fallbackStyle}`,
        audioUrl: url,
        duration: 0,
        style: fallbackStyle,
      }));
  }

  return [];
}

function prepareLyricsForSuno(raw: string): { cleanedLyrics: string; extractedTitle: string | null } {
  let text = (raw || '')
    .replace(/```?LYRICS```?/gi, '')
    .replace(/```/g, '')
    .trim();

  // If lyrics start with a standalone title line before the first [Section] tag,
  // extract it as title and remove it so Suno never sings the title out loud.
  let extractedTitle: string | null = null;
  const firstTagIndex = text.search(/^\[[^\]]+\]/m);
  if (firstTagIndex > 0) {
    const beforeTag = text.slice(0, firstTagIndex).trim();
    const beforeLines = beforeTag.split('\n').map(l => l.trim()).filter(Boolean);
    if (beforeLines.length === 1 && beforeLines[0].length <= 80) {
      extractedTitle = beforeLines[0].replace(/^#+\s*/, '').replace(/\*\*/g, '').trim();
      text = text.slice(firstTagIndex).trim();
    }
  }

  // Convert Ukrainian/Russian section headers into native Suno English metatags
  // so Suno follows musical structure (chorus lift, bridge, outro) and never vocalizes tag names.
  const cleanedLyrics = text
    .replace(/\[\s*куплет\s*(\d*)\s*\]/gi, (_, num) => (num ? `[Verse ${num}]` : '[Verse]'))
    .replace(/\[\s*(?:приспів|припев)\s*(\d*)\s*\]/gi, '[Chorus]')
    .replace(/\[\s*(?:передприспів|предприпев|пре-?приспів|пре-?припев)\s*\]/gi, '[Pre-Chorus]')
    .replace(/\[\s*(?:брідж|бридж|міст|перехід)\s*\]/gi, '[Bridge]')
    .replace(/\[\s*(?:фінал|финал|аутро|кінцівка|концовка)\s*\]/gi, '[Outro]')
    .replace(/\[\s*(?:інтро|интро|вступ)\s*\]/gi, '[Intro]')
    .trim()
    .slice(0, 5000);

  return { cleanedLyrics, extractedTitle };
}

function normalizeUnitWeight(value: unknown): number | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  const num = Number(value);
  if (!Number.isFinite(num)) return undefined;
  const scaled = num > 1 ? num / 100 : num;
  const clamped = Math.max(0, Math.min(1, scaled));
  return Math.round(clamped * 100) / 100;
}

interface KieCreateAttemptResult {
  ok: boolean;
  httpStatus: number;
  code?: number;
  msg?: string;
  taskId?: string;
  rawText?: string;
}

async function callKieCreateTask(
  apiKey: string,
  payload: Record<string, unknown>
): Promise<KieCreateAttemptResult> {
  const response = await fetch('https://api.kie.ai/api/v1/jobs/createTask', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const rawText = await response.text();
  let parsed: any = null;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    // non-JSON response
  }

  if (!response.ok) {
    return {
      ok: false,
      httpStatus: response.status,
      code: parsed?.code,
      msg: parsed?.msg || parsed?.message || rawText.slice(0, 300),
      rawText: rawText.slice(0, 400),
    };
  }

  if (parsed?.code === 200 && parsed?.data?.taskId) {
    return {
      ok: true,
      httpStatus: response.status,
      code: 200,
      taskId: parsed.data.taskId,
    };
  }

  return {
    ok: false,
    httpStatus: response.status,
    code: parsed?.code,
    msg: parsed?.msg || parsed?.message || rawText.slice(0, 300),
    rawText: rawText.slice(0, 400),
  };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body: MusicGenerationRequest = await req.json();
    const {
      lyrics = '',
      style,
      title,
      userFeedback,
      model = 'V6',
      duration,
      vocalGender,
      styleWeight,
      weirdnessConstraint,
      audioWeight,
      negativeTags,
    } = body;

    if (!lyrics && !userFeedback) {
      return new Response(
        JSON.stringify({ success: false, error: 'Lyrics are required' }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const sunoKey = Deno.env.get('SUNO_API_KEY')?.trim();
    const kieKey = Deno.env.get('KIE_API_KEY')?.trim();
    const candidateKeys = [sunoKey, kieKey].filter(
      (k, idx, arr): k is string => Boolean(k) && arr.indexOf(k) === idx
    );

    if (candidateKeys.length === 0) {
      return new Response(
        JSON.stringify({ success: false, error: 'SUNO_API_KEY / KIE_API_KEY is not configured' }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const sunoModel = normalizeSunoModel(model);
    const normalizedGender = normalizeVocalGender(
      typeof vocalGender === 'string' ? vocalGender : undefined
    );
    const normalizedNegativeTags = Array.isArray(negativeTags)
      ? negativeTags.filter(Boolean).join(', ').trim()
      : typeof negativeTags === 'string'
        ? negativeTags.trim()
        : '';

    const rawSource = userFeedback || lyrics || '';
    console.log('Starting Suno V6 music generation:', rawSource.substring(0, 100) + '...');
    console.log('Model:', sunoModel, 'Style:', style || 'auto-detect', 'Duration:', duration || 'auto');

    const analysis = analyzeLyrics(rawSource);
    const { cleanedLyrics: songLyrics, extractedTitle } = prepareLyricsForSuno(rawSource);
    const musicStyle = (typeof style === 'string' && style.trim())
      ? style.trim().slice(0, 1000)
      : generateStyleFromAnalysis(analysis);
    const songTitle = (
      (typeof title === 'string' && title.trim()) ||
      extractedTitle ||
      extractTitle(rawSource) ||
      'Personal Song'
    ).slice(0, 80);

    const parsedDuration =
      duration !== undefined && duration !== null && Number.isFinite(Number(duration))
        ? Math.max(10, Math.min(360, Math.round(Number(duration))))
        : undefined;

    const sw = normalizeUnitWeight(styleWeight);
    const wc = normalizeUnitWeight(weirdnessConstraint);
    const aw = normalizeUnitWeight(audioWeight);

    // Full V6 payload
    const fullInput: Record<string, unknown> = {
      model: sunoModel,
      custom_mode: true,
      instrumental: false,
      title: songTitle,
      lyrics: songLyrics,
      style: musicStyle,
    };
    if (parsedDuration !== undefined) fullInput.duration = parsedDuration;
    if (normalizedGender) fullInput.vocal_gender = normalizedGender;
    if (sw !== undefined) fullInput.style_weight = sw;
    if (wc !== undefined) fullInput.weirdness_constraint = wc;
    if (aw !== undefined) fullInput.audio_weight = aw;
    if (normalizedNegativeTags) fullInput.negative_tags = normalizedNegativeTags;

    // Minimal clean fallback payload (with & without duration)
    const minimalWithDuration: Record<string, unknown> = {
      model: sunoModel,
      custom_mode: true,
      instrumental: false,
      title: songTitle,
      lyrics: songLyrics,
      style: musicStyle,
      ...(parsedDuration !== undefined ? { duration: parsedDuration } : {}),
    };

    const minimalNoDuration: Record<string, unknown> = {
      model: sunoModel,
      custom_mode: true,
      instrumental: false,
      title: songTitle,
      lyrics: songLyrics,
      style: musicStyle,
    };

    const payloadAttempts: Array<{ label: string; payload: Record<string, unknown> }> = [
      { label: 'full', payload: { model: 'ai-music-api/generate', input: fullInput } },
      {
        label: 'minimal+callback',
        payload: {
          model: 'ai-music-api/generate',
          callBackUrl: 'https://api.kie.ai/placeholder-callback',
          input: minimalWithDuration,
        },
      },
    ];
    if (parsedDuration !== undefined) {
      payloadAttempts.push({
        label: 'minimal-noduration',
        payload: { model: 'ai-music-api/generate', input: minimalNoDuration },
      });
    }

    let createdTaskId: string | null = null;
    let lastError = 'Unknown Kie.ai error';

    for (let keyIdx = 0; keyIdx < candidateKeys.length && !createdTaskId; keyIdx++) {
      const apiKey = candidateKeys[keyIdx];
      for (const attempt of payloadAttempts) {
        console.log(`Kie.ai createTask attempt [${attempt.label}] (key #${keyIdx + 1}):`, JSON.stringify(attempt.payload));
        const res = await callKieCreateTask(apiKey, attempt.payload);
        if (res.ok && res.taskId) {
          createdTaskId = res.taskId;
          console.log(`Suno V6 task created [${attempt.label}]:`, createdTaskId);
          break;
        }

        lastError = `Kie.ai [${attempt.label}] HTTP ${res.httpStatus} (code ${res.code ?? 'n/a'}): ${res.msg || res.rawText || 'Unknown error'}`;
        console.error(lastError);

        // If auth/credit failure (401/402), jump straight to next candidate API key
        if (res.httpStatus === 401 || res.httpStatus === 402 || res.code === 401 || res.code === 402) {
          break;
        }
      }
    }

    if (!createdTaskId) {
      return new Response(
        JSON.stringify({
          success: false,
          error: lastError,
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Hand off taskId immediately so the client polls check-music-status cleanly
    // without ever risking a Supabase Edge Function 50s/60s gateway timeout.
    return new Response(
      JSON.stringify({
        success: true,
        status: 'pending',
        taskId: createdTaskId,
        model: sunoModel,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Suno music generation error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

// Helper functions
function detectLanguage(lyrics: string): string {
  const ukrainianMarkers = ['щ', 'є', 'ї', 'і', 'ґ', 'й'];
  const russianMarkers = ['ё', 'ъ', 'ы', 'э'];

  for (const marker of ukrainianMarkers) {
    if (lyrics.toLowerCase().includes(marker)) {
      return 'Ukrainian';
    }
  }

  for (const marker of russianMarkers) {
    if (lyrics.toLowerCase().includes(marker)) {
      return 'Russian';
    }
  }

  return 'English';
}

function analyzeLyrics(lyrics: string) {
  const language = detectLanguage(lyrics);

  // Detect mood
  const positiveWords = ['happy', 'joy', 'love', 'celebrate', 'smile', 'радість', 'щастя', 'кохання', 'святкуй'];
  const melancholicWords = ['sad', 'cry', 'lonely', 'miss', 'сумно', 'плач', 'самотній'];

  const lowerLyrics = lyrics.toLowerCase();
  const hasPositive = positiveWords.some(word => lowerLyrics.includes(word));
  const hasMelancholic = melancholicWords.some(word => lowerLyrics.includes(word));

  let mood = 'neutral';
  if (hasPositive && !hasMelancholic) mood = 'positive';
  else if (hasMelancholic && !hasPositive) mood = 'melancholic';

  return {
    language,
    mood,
  };
}

function generateStyleFromAnalysis(analysis: any): string {
  const styles = [];

  // Add genre based on mood
  if (analysis.mood === 'positive') {
    styles.push('Pop', 'Upbeat', 'Energetic');
  } else if (analysis.mood === 'melancholic') {
    styles.push('Ballad', 'Emotional', 'Slow');
  } else {
    styles.push('Contemporary', 'Melodic');
  }

  return styles.join(', ');
}

function extractTitle(lyrics: string): string | null {
  const lines = lyrics
    .trim()
    .split('\n')
    .map(l => l.trim())
    .filter(l => l.length > 0 && !/^\[.*\]$/.test(l));

  if (lines.length === 0) return null;
  const firstLine = lines[0];

  const titleMatch = firstLine.match(/^["'](.+)["']$/);
  if (titleMatch) {
    return titleMatch[1];
  }

  if (firstLine.length <= 50) {
    return firstLine;
  }

  return null;
}
