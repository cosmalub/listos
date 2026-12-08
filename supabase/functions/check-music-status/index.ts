const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface MusicVariant {
  id: string;
  title: string;
  description: string;
  audioUrl: string;
  duration: number;
  style: string;
}

function extractVariants(taskData: any): MusicVariant[] {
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
        .map((item: any, index: number) => ({
          id: item.id || `variant-${index + 1}`,
          title: item.title || `Варіант ${index + 1}`,
          description: item.tags || item.style || '',
          audioUrl: item.audio_url || item.audioUrl || item.stream_audio_url || item.streamAudioUrl || '',
          duration: Number(item.duration) || 0,
          style: item.tags || item.style || '',
        }))
        .filter((v: MusicVariant) => !!v.audioUrl);

      if (variants.length > 0) return variants;
    }
  }

  const resultUrls = parsed?.resultUrls;
  if (Array.isArray(resultUrls) && resultUrls.length > 0) {
    return resultUrls
      .filter((u: any) => typeof u === 'string' && u.length > 0)
      .map((url: string, index: number) => ({
        id: `variant-${index + 1}`,
        title: `Варіант ${index + 1}`,
        description: '',
        audioUrl: url,
        duration: 0,
        style: '',
      }));
  }

  return [];
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { taskId } = await req.json();

    if (!taskId) {
      return new Response(
        JSON.stringify({ status: 'failed', success: false, error: 'Task ID is required' }),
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
        JSON.stringify({ status: 'failed', success: false, error: 'SUNO_API_KEY / KIE_API_KEY is not configured' }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Checking Suno status for task:', taskId);

    let statusResult: any = null;
    let lastError = 'Failed to check task status';

    for (const apiKey of candidateKeys) {
      // 1. Primary: unified Kie.ai Jobs API (Suno V6)
      const unifiedResp = await fetch(`https://api.kie.ai/api/v1/jobs/recordInfo?taskId=${encodeURIComponent(taskId)}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      });
      const unifiedJson = unifiedResp.ok ? await unifiedResp.json().catch(() => null) : null;

      if (unifiedResp.ok && unifiedJson?.code === 200 && unifiedJson?.data) {
        statusResult = unifiedJson;
        break;
      }

      // 2. Legacy fallback for tasks created via old /api/v1/generate endpoint
      const legacyResp = await fetch(`https://api.kie.ai/api/v1/generate/record-info?taskId=${encodeURIComponent(taskId)}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      });
      const legacyJson = legacyResp.ok ? await legacyResp.json().catch(() => null) : null;

      if (legacyResp.ok && legacyJson?.code === 200 && legacyJson?.data) {
        statusResult = legacyJson;
        break;
      }

      lastError = unifiedJson?.msg || legacyJson?.msg || `Kie.ai status HTTP ${unifiedResp.status}/${legacyResp.status}`;
    }

    if (!statusResult) {
      console.error('Could not retrieve task status:', lastError);
      return new Response(
        JSON.stringify({
          status: 'pending',
          message: 'Очікуємо відповідь від сервера генерації...',
          debugError: lastError,
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const taskData = statusResult.data;
    const rawState = (taskData?.state || taskData?.status || '').toLowerCase();
    console.log('Task state:', rawState);

    // Still processing
    if (
      !rawState ||
      rawState === 'waiting' ||
      rawState === 'queuing' ||
      rawState === 'generating' ||
      rawState === 'pending' ||
      rawState === 'text_success'
    ) {
      return new Response(
        JSON.stringify({
          status: 'pending',
          message: 'Музика ще генерується, спробуйте через 10 секунд',
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Failed
    if (
      rawState === 'fail' ||
      rawState.includes('failed') ||
      rawState === 'callback_exception' ||
      rawState === 'sensitive_word_error'
    ) {
      const errorMessage =
        taskData?.failMsg ||
        taskData?.errorMessage ||
        taskData?.failReason ||
        `Generation failed with status: ${rawState}`;
      console.error('Task failed:', errorMessage);
      return new Response(
        JSON.stringify({
          status: 'failed',
          success: false,
          error: errorMessage,
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Completed
    if (rawState === 'success' || rawState === 'first_success') {
      const variants = extractVariants(taskData);

      if (variants.length === 0) {
        console.warn('Tracks not ready yet in completed payload, waiting...');
        return new Response(
          JSON.stringify({
            status: 'pending',
            message: 'Дані ще обробляються',
          }),
          {
            status: 200,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }

      console.log('Music generation completed:', variants.length, 'variants');

      return new Response(
        JSON.stringify({
          status: 'completed',
          success: true,
          variants,
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    console.warn('Unexpected task state:', rawState, 'Full taskData:', taskData);
    return new Response(
      JSON.stringify({
        status: 'pending',
        message: `Статус: ${rawState}`,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error checking music status:', error);
    return new Response(
      JSON.stringify({
        status: 'failed',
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
