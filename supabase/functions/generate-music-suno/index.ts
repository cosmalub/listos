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

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const {
      lyrics,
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
    }: MusicGenerationRequest = await req.json();

    const apiKey = Deno.env.get('SUNO_API_KEY') || Deno.env.get('KIE_API_KEY');
    if (!apiKey) {
      throw new Error('SUNO_API_KEY / KIE_API_KEY is not configured');
    }

    const sunoModel = normalizeSunoModel(model);
    const normalizedGender = normalizeVocalGender(vocalGender);
    const normalizedNegativeTags = Array.isArray(negativeTags)
      ? negativeTags.filter(Boolean).join(', ')
      : negativeTags;

    console.log('Starting Suno V6 music generation with lyrics:', lyrics.substring(0, 100) + '...');
    console.log('Model:', sunoModel, 'Style:', style || 'auto-detect', 'Duration:', duration || 'auto');

    // Analyze lyrics for style and language
    const analysis = analyzeLyrics(lyrics);
    console.log('Detected language:', analysis.language);

    const { cleanedLyrics: songLyrics, extractedTitle } = prepareLyricsForSuno(userFeedback || lyrics || '');
    const musicStyle = style || generateStyleFromAnalysis(analysis);
    const songTitle = (title || extractedTitle || extractTitle(lyrics) || 'Generated Song').slice(0, 80);

    // Validate optional parameters (expecting 0-100 range from AI analysis)
    if (styleWeight !== undefined && (styleWeight < 0 || styleWeight > 100)) {
      throw new Error('styleWeight must be between 0 and 100');
    }
    if (weirdnessConstraint !== undefined && (weirdnessConstraint < 0 || weirdnessConstraint > 100)) {
      throw new Error('weirdnessConstraint must be between 0 and 100');
    }
    if (audioWeight !== undefined && (audioWeight < 0 || audioWeight > 100)) {
      throw new Error('audioWeight must be between 0 and 100');
    }

    // Build unified Kie.ai Suno V6 createTask input
    const input: Record<string, unknown> = {
      model: sunoModel,
      custom_mode: true,
      instrumental: false,
      title: songTitle,
      lyrics: songLyrics,
      style: musicStyle,
    };

    if (duration !== undefined && Number.isFinite(Number(duration))) {
      input.duration = Math.max(10, Math.min(360, Math.round(Number(duration))));
    }
    if (normalizedGender) input.vocal_gender = normalizedGender;
    if (styleWeight !== undefined) input.style_weight = Math.round(styleWeight) / 100;
    if (weirdnessConstraint !== undefined) input.weirdness_constraint = Math.round(weirdnessConstraint) / 100;
    if (audioWeight !== undefined) input.audio_weight = Math.round(audioWeight) / 100;
    if (normalizedNegativeTags) input.negative_tags = normalizedNegativeTags;

    const requestBody = {
      model: 'ai-music-api/generate',
      input,
    };

    console.log('Kie.ai Suno V6 createTask request:', JSON.stringify(requestBody, null, 2));

    // Step 1: Create music task via unified Kie.ai Jobs API
    const generateResponse = await fetch('https://api.kie.ai/api/v1/jobs/createTask', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!generateResponse.ok) {
      const errorText = await generateResponse.text();
      console.error('Kie.ai Suno createTask error:', errorText);
      throw new Error(`Suno generation failed: ${errorText}`);
    }

    const generateResult = await generateResponse.json();
    if (generateResult.code !== 200 || !generateResult.data?.taskId) {
      throw new Error(`Suno error: ${generateResult.msg || 'Unknown error'}`);
    }

    const taskId = generateResult.data.taskId;
    console.log('Suno V6 task created:', taskId);

    // Step 2: Poll for completion (up to 45 seconds before handing off taskId to client polling)
    const maxAttempts = 9;
    let attempts = 0;
    let variants: MusicVariant[] = [];

    while (attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 5000));

      const statusResponse = await fetch(`https://api.kie.ai/api/v1/jobs/recordInfo?taskId=${taskId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
        },
      });

      if (!statusResponse.ok) {
        console.error('Status check failed:', await statusResponse.text());
        attempts++;
        continue;
      }

      const statusResult = await statusResponse.json();
      if (statusResult.code !== 200) {
        console.error('Status error:', statusResult.msg);
        attempts++;
        continue;
      }

      const taskData = statusResult.data;
      const state = (taskData?.state || taskData?.status || '').toLowerCase();
      console.log(`Task state (attempt ${attempts + 1}):`, state);

      if (state === 'success' || state === 'first_success') {
        variants = extractTracksFromRecordInfo(taskData, songTitle, musicStyle);
        if (variants.length > 0) {
          break;
        }
      } else if (state === 'fail' || state.includes('failed') || state.includes('error')) {
        throw new Error(taskData?.failMsg || taskData?.errorMessage || `Generation failed with state: ${state}`);
      }

      attempts++;
    }

    if (variants.length === 0) {
      return new Response(
        JSON.stringify({
          error: 'Music generation is still processing. Continuing status check...',
          taskId,
          status: 'pending',
        }),
        {
          status: 202,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    console.log(`Successfully generated ${variants.length} Suno V6 music variant(s)`);

    return new Response(
      JSON.stringify({
        success: true,
        variants,
        taskId,
      }),
      {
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
        status: 500,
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
  const lines = lyrics.trim().split('\n');
  const firstLine = lines[0].trim();
  
  // Remove quotes if present
  const titleMatch = firstLine.match(/^["'](.+)["']$/);
  if (titleMatch) {
    return titleMatch[1];
  }
  
  // Return first line if it's short enough
  if (firstLine.length <= 50 && firstLine.length > 0) {
    return firstLine;
  }
  
  return null;
}
