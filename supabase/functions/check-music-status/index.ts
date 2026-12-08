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
      throw new Error('Task ID is required');
    }

    const apiKey = Deno.env.get('SUNO_API_KEY') || Deno.env.get('KIE_API_KEY');
    if (!apiKey) {
      throw new Error('SUNO_API_KEY / KIE_API_KEY is not configured');
    }

    console.log('Checking Suno status for task:', taskId);

    // 1. Primary: unified Kie.ai Jobs API (Suno V6)
    let statusResponse = await fetch(`https://api.kie.ai/api/v1/jobs/recordInfo?taskId=${taskId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    let statusResult = statusResponse.ok ? await statusResponse.json() : null;

    // 2. Legacy fallback for tasks created via old /api/v1/generate endpoint
    if (!statusResponse.ok || statusResult?.code !== 200) {
      console.log('Unified recordInfo returned non-200, trying legacy generate/record-info...');
      statusResponse = await fetch(`https://api.kie.ai/api/v1/generate/record-info?taskId=${taskId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      });

      if (!statusResponse.ok) {
        const errorText = await statusResponse.text();
        console.error('Kie.ai API error:', errorText);
        throw new Error(`Kie.ai API error: ${statusResponse.status} ${errorText}`);
      }

      statusResult = await statusResponse.json();
    }

    console.log('Status result:', JSON.stringify(statusResult, null, 2));

    if (statusResult.code !== 200) {
      console.error('API returned error code:', statusResult.code, statusResult.msg);
      throw new Error(statusResult.msg || 'Failed to check task status');
    }

    const taskData = statusResult.data;
    const rawState = (taskData?.state || taskData?.status || '').toLowerCase();
    console.log('Task state:', rawState);

    // Still processing
    if (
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
      rawState === 'create_task_failed' ||
      rawState === 'generate_audio_failed' ||
      rawState === 'callback_exception' ||
      rawState === 'sensitive_word_error'
    ) {
      const errorMessage =
        taskData?.failMsg ||
        taskData?.errorMessage ||
        taskData?.failReason ||
        `Generation failed with status: ${rawState}`;
      console.error('Task failed:', errorMessage);
      throw new Error(errorMessage);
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
    throw new Error(`Unexpected task status: ${rawState}`);

  } catch (error) {
    console.error('Error checking music status:', error);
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
